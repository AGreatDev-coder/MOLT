import Phaser from 'phaser';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';
import { audioManager } from '../systems/AudioManager.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    crazyGamesManager.onAudioMuteChanged = () => {
      audioManager.applySettings();
    };
    crazyGamesManager.init();
    this.scene.start('PreloadScene');
  }
}
