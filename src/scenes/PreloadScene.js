import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { ArtGenerator } from '../systems/ArtGenerator.js';
import { audioManager } from '../systems/AudioManager.js';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  create() {
    this._startedMenu = false;
    crazyGamesManager.loadingStart();

    const bg = this.add.graphics();
    bg.fillGradientStyle(0x261a36, 0x261a36, 0x4c304f, 0x4c304f, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 60, 'MOLT', {
        fontFamily: 'Georgia, serif',
        fontSize: '64px',
        fontStyle: 'bold',
        color: '#fbf4e4'
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 12, 'Folding the living paper world...', {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '20px',
        color: '#e5c99b'
      })
      .setOrigin(0.5);

    const barBg = this.add.graphics();
    barBg.fillStyle(0x160e21, 0.9);
    barBg.fillRoundedRect(GAME_WIDTH / 2 - 200, GAME_HEIGHT / 2 + 28, 400, 18, 9);

    const barFill = this.add.graphics();
    const goToMenu = () => {
      if (this._startedMenu) return;
      this._startedMenu = true;
      crazyGamesManager.loadingStop();
      this.scene.start('MenuScene');
    };

    this.time.delayedCall(60, () => {
      try {
        ArtGenerator.generateAll(this);
      } catch (err) {
        console.error('ArtGenerator failed:', err);
      }
      barFill.clear();
      barFill.fillStyle(0xf2b84b, 1);
      barFill.fillRoundedRect(GAME_WIDTH / 2 - 196, GAME_HEIGHT / 2 + 32, 392 * 0.55, 10, 5);
    });

    this.time.delayedCall(150, () => {
      try {
        audioManager.init();
      } catch (err) {
        console.warn('Audio init deferred:', err);
      }
      barFill.clear();
      barFill.fillStyle(0xf2b84b, 1);
      barFill.fillRoundedRect(GAME_WIDTH / 2 - 196, GAME_HEIGHT / 2 + 32, 392, 10, 5);
    });

    this.time.delayedCall(260, goToMenu);
    setTimeout(goToMenu, 2500);
  }
}
