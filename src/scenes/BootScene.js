import Phaser from 'phaser';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';
import { audioManager } from '../systems/AudioManager.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  async create() {
    crazyGamesManager.onAudioMuteChanged = () => {
      audioManager.applySettings();
    };
    await crazyGamesManager.init();
    this.scene.start('PreloadScene');
  }
}
