import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { getLevelMetaByGlobalIndex } from '../data/worlds.js';
import { BackgroundRenderer } from '../systems/BackgroundRenderer.js';
import { audioManager } from '../systems/AudioManager.js';
import { saveManager } from '../systems/SaveManager.js';

export class WorldTransitionScene extends Phaser.Scene {
  constructor() {
    super('WorldTransitionScene');
  }

  init(data) {
    this.targetLevelIndex = data?.levelIndex ?? 0;
  }

  create() {
    const { world } = getLevelMetaByGlobalIndex(this.targetLevelIndex);
    const canSkip = saveManager.hasSeenWorldCinematic(world.id);
    saveManager.markWorldCinematicSeen(world.id);

    audioManager.playSfx('pageTurn');
    audioManager.playMusic(world.theme.musicKey);

    BackgroundRenderer.create(this, world.theme, world.id);

    const leftFold = this.add.rectangle(GAME_WIDTH / 4, GAME_HEIGHT / 2, GAME_WIDTH / 2 + 4, GAME_HEIGHT, 0xfbf4e4).setDepth(20);
    const rightFold = this.add.rectangle((GAME_WIDTH * 3) / 4, GAME_HEIGHT / 2, GAME_WIDTH / 2 + 4, GAME_HEIGHT, 0xf0e2c6).setDepth(20);

    this.tweens.add({
      targets: leftFold,
      x: -GAME_WIDTH / 4,
      scaleX: 0.25,
      duration: 950,
      ease: 'Cubic.easeInOut'
    });
    this.tweens.add({
      targets: rightFold,
      x: GAME_WIDTH + GAME_WIDTH / 4,
      scaleX: 0.25,
      duration: 950,
      ease: 'Cubic.easeInOut'
    });

    const titleBox = this.add.container(GAME_WIDTH / 2, GAME_HEIGHT / 2).setDepth(25).setAlpha(0);

    const badge = this.add
      .text(0, -68, `WORLD ${world.id}`, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '20px',
        fontStyle: 'bold',
        letterSpacing: 6,
        color: '#ffe89c',
        stroke: '#160e21',
        strokeThickness: 5
      })
      .setOrigin(0.5);

    const title = this.add
      .text(0, -16, world.name.toUpperCase(), {
        fontFamily: 'Georgia, serif',
        fontSize: '46px',
        fontStyle: 'bold',
        color: '#fff9eb',
        stroke: '#160e21',
        strokeThickness: 8
      })
      .setOrigin(0.5);

    const sub = this.add
      .text(0, 38, world.subtitle, {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        fontStyle: 'italic',
        color: '#f7e6c4',
        stroke: '#160e21',
        strokeThickness: 4
      })
      .setOrigin(0.5);

    titleBox.add([badge, title, sub]);

    this.tweens.add({
      targets: titleBox,
      alpha: 1,
      y: GAME_HEIGHT / 2 - 10,
      duration: 750,
      delay: 320,
      ease: 'Cubic.easeOut'
    });

    const proceed = () => {
      if (this._done) return;
      this._done = true;
      this.scene.start('GameScene', { levelIndex: this.targetLevelIndex });
    };

    if (canSkip) {
      const skipTxt = this.add
        .text(GAME_WIDTH - 28, GAME_HEIGHT - 28, 'Click or Press SPACE to Skip →', {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '15px',
          fontWeight: 'bold',
          color: '#fff4d4',
          backgroundColor: '#1b1224cc',
          padding: { x: 12, y: 7 }
        })
        .setOrigin(1, 1)
        .setDepth(30)
        .setInteractive({ useHandCursor: true });

      skipTxt.on('pointerdown', proceed);
      this.input.once('pointerdown', proceed);
      this.input.keyboard.once('keydown-SPACE', proceed);
    }

    this.time.delayedCall(2750, proceed);
  }
}
