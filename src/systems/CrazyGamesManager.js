import { saveManager } from './SaveManager.js';

class CrazyGamesManager {
  constructor() {
    this.sdk = null;
    this.initStarted = false;
    this.isAvailable = false;
    this.isGameplayActive = false;
    this.pendingLoadingState = null;
    this.onAudioMuteChanged = null;
  }

  async init() {
    if (this.initStarted) return;
    this.initStarted = true;

    try {
      if (typeof window === 'undefined') return;

      let attempts = 0;
      while (!window.CrazyGames?.SDK && attempts < 40) {
        await new Promise((r) => setTimeout(r, 100));
        attempts++;
      }

      if (!window.CrazyGames?.SDK) {
        this.isAvailable = false;
        return;
      }

      this.sdk = window.CrazyGames.SDK;
      await Promise.race([
        this.sdk.init(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('SDK init timeout')), 4000))
      ]);
      this.isAvailable = true;

      if (this.pendingLoadingState === 'start') {
        this.loadingStart();
      } else if (this.pendingLoadingState === 'stop') {
        this.loadingStart();
        this.loadingStop();
      }
      if (this.isGameplayActive) {
        try {
          this.sdk.game?.gameplayStart?.();
        } catch {
          // ignore
        }
      }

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
              // ignore storage quota errors
            }
          };
        } catch {
          // ignore data API errors
        }
      }
    } catch {
      this.isAvailable = false;
    }
  }

  loadingStart() {
    this.pendingLoadingState = 'start';
    try {
      if (this.isAvailable) this.sdk.game.loadingStart();
    } catch {
      // ignore
    }
  }

  loadingStop() {
    this.pendingLoadingState = 'stop';
    try {
      if (this.isAvailable) this.sdk.game.loadingStop();
    } catch {
      // ignore
    }
  }

  gameplayStart() {
    if (this.isGameplayActive) return;
    this.isGameplayActive = true;
    try {
      if (this.isAvailable) this.sdk.game.gameplayStart();
    } catch {
      // ignore
    }
  }

  gameplayStop() {
    if (!this.isGameplayActive) return;
    this.isGameplayActive = false;
    try {
      if (this.isAvailable) this.sdk.game.gameplayStop();
    } catch {
      // ignore
    }
  }

  happytime() {
    try {
      if (this.isAvailable) this.sdk.game.happytime();
    } catch {
      // ignore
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
