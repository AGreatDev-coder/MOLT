import { saveManager } from './SaveManager.js';

class CrazyGamesManager {
  constructor() {
    this.sdk = null;
    this.initialized = false;
    this.isAvailable = false;
    this.isGameplayActive = false;
    this.onAudioMuteChanged = null;
  }

  async init() {
    if (this.initialized) return;
    this.initialized = true;

    try {
      if (typeof window !== 'undefined' && window.CrazyGames?.SDK) {
        this.sdk = window.CrazyGames.SDK;
        await this.sdk.init();
        this.isAvailable = true;

        const settings = this.sdk.game?.settings;
        if (settings && typeof settings.muteAudio === 'boolean') {
          saveManager.updateSettings({ muted: settings.muteAudio });
          if (this.onAudioMuteChanged) this.onAudioMuteChanged(settings.muteAudio);
        }

        this.sdk.game?.addSettingsChangeListener?.((newSettings) => {
          if (typeof newSettings.muteAudio === 'boolean') {
            saveManager.updateSettings({ muted: newSettings.muteAudio });
            if (this.onAudioMuteChanged) this.onAudioMuteChanged(newSettings.muteAudio);
          }
        });

        if (this.sdk.data) {
          try {
            const cloudRaw = this.sdk.data.getItem('molt_living_paper_save_v1');
            if (cloudRaw) saveManager.mergeCloudData(cloudRaw);
            saveManager.cloudSyncFn = (k, v) => {
              try {
                this.sdk.data.setItem(k, v);
              } catch {

              }
            };
          } catch {

          }
        }
      }
    } catch {
      this.isAvailable = false;
    }
  }

  loadingStart() {
    try {
      if (this.isAvailable) this.sdk.game.loadingStart();
    } catch {

    }
  }

  loadingStop() {
    try {
      if (this.isAvailable) this.sdk.game.loadingStop();
    } catch {

    }
  }

  gameplayStart() {
    if (this.isGameplayActive) return;
    this.isGameplayActive = true;
    try {
      if (this.isAvailable) this.sdk.game.gameplayStart();
    } catch {

    }
  }

  gameplayStop() {
    if (!this.isGameplayActive) return;
    this.isGameplayActive = false;
    try {
      if (this.isAvailable) this.sdk.game.gameplayStop();
    } catch {

    }
  }

  happytime() {
    try {
      if (this.isAvailable) this.sdk.game.happytime();
    } catch {

    }
  }

  requestMidgameAd(onPauseAudio, onResumeAudio) {
    return new Promise((resolve) => {
      if (!this.isAvailable || !this.sdk?.ad) {
        resolve(false);
        return;
      }
      try {
        this.sdk.ad.requestAd('midgame', {
          adStarted: () => {
            if (onPauseAudio) onPauseAudio(true);
          },
          adFinished: () => {
            if (onResumeAudio) onResumeAudio(false);
            resolve(true);
          },
          adError: () => {
            if (onResumeAudio) onResumeAudio(false);
            resolve(false);
          }
        });
      } catch {
        if (onResumeAudio) onResumeAudio(false);
        resolve(false);
      }
    });
  }
}

export const crazyGamesManager = new CrazyGamesManager();
