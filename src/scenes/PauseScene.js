import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { audioManager } from '../systems/AudioManager.js';
import { uiOverlay } from '../systems/UIOverlayManager.js';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';

export class PauseScene extends Phaser.Scene {
  constructor() {
    super('PauseScene');
  }

  init(data) {
    this.levelIndex = data?.levelIndex ?? 0;
  }

  create() {
    crazyGamesManager.gameplayStop();

    const dim = this.add.graphics();
    dim.fillStyle(0x120c1a, 0.72);
    dim.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const card = this.add.graphics();
    card.fillStyle(0xfbf4e4, 1);
    card.fillRoundedRect(GAME_WIDTH / 2 - 200, GAME_HEIGHT / 2 - 190, 400, 380, 12);
    card.lineStyle(3, 0xb89f78, 1);
    card.strokeRoundedRect(GAME_WIDTH / 2 - 200, GAME_HEIGHT / 2 - 190, 400, 380, 12);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 140, 'PAUSED', {
        fontFamily: 'Georgia, serif',
        fontSize: '36px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);

    const buttons = [
      { label: 'RESUME', primary: true, action: () => this._resume() },
      { label: 'RESTART LEVEL', primary: false, action: () => this._restart() },
      { label: 'SETTINGS', primary: false, action: () => uiOverlay.showSettings() },
      { label: 'HOW TO PLAY', primary: false, action: () => uiOverlay.showHowToPlay() },
      { label: 'MAIN MENU', primary: false, action: () => this._menu() }
    ];

    buttons.forEach((b, i) => {
      this._makeBtn(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 68 + i * 56, b.label, b.primary, b.action);
    });

    this.input.keyboard.once('keydown-ESC', () => this._resume());
  }

  _resume() {
    uiOverlay.clear();
    audioManager.playSfx('ui');
    crazyGamesManager.gameplayStart();
    this.scene.resume('GameScene');
    this.scene.stop();
  }

  _restart() {
    uiOverlay.clear();
    audioManager.playSfx('ui');
    this.scene.stop('GameScene');
    this.scene.start('GameScene', { levelIndex: this.levelIndex });
  }

  _menu() {
    uiOverlay.clear();
    audioManager.playSfx('ui');
    this.scene.stop('GameScene');
    this.scene.start('MenuScene');
  }

  _makeBtn(x, y, label, primary, onClick) {
    const c = this.add.container(x, y);
    const bg = this.add.graphics();
    bg.fillStyle(primary ? 0xf2b84b : 0xefe2ca, 1);
    bg.fillRoundedRect(-130, -20, 260, 40, 7);
    bg.lineStyle(2, primary ? 0x996314 : 0x9e8462, 1);
    bg.strokeRoundedRect(-130, -20, 260, 40, 7);
    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);
    c.add([bg, txt]);
    c.setSize(260, 40);
    c.setInteractive({ useHandCursor: true });
    c.on('pointerover', () => c.setScale(1.03));
    c.on('pointerout', () => c.setScale(1));
    c.on('pointerdown', () => {
      audioManager.playSfx('ui');
      onClick();
    });
  }
}
