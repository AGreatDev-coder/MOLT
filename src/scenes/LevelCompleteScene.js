import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { TOTAL_LEVELS, getLevelMetaByGlobalIndex } from '../data/worlds.js';
import { BackgroundRenderer } from '../systems/BackgroundRenderer.js';
import { audioManager } from '../systems/AudioManager.js';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';

export class LevelCompleteScene extends Phaser.Scene {
  constructor() {
    super('LevelCompleteScene');
  }

  init(data) {
    this.levelIndex = data?.levelIndex ?? 0;
    this.shardsCollected = data?.shardsCollected ?? 0;
    this.totalShards = data?.totalShards ?? 3;
    this.stars = data?.stars ?? 1;
    this.elapsedMs = data?.elapsedMs ?? 0;
  }

  create() {
    crazyGamesManager.gameplayStop();
    const { world, level } = getLevelMetaByGlobalIndex(this.levelIndex);
    BackgroundRenderer.create(this, world.theme, world.id);

    const isFinalVictory = this.levelIndex === TOTAL_LEVELS - 1;
    if (this.stars === 3 || isFinalVictory) {
      crazyGamesManager.happytime();
    }

    const card = this.add.container(GAME_WIDTH / 2, GAME_HEIGHT / 2);
    card.setScale(0.2, 0.05);

    const bg = this.add.graphics();
    bg.fillStyle(0x160f1f, 0.45);
    bg.fillRoundedRect(-270, -210, 540, 420, 14);
    bg.fillStyle(0xfbf4e4, 1);
    bg.fillRoundedRect(-270, -216, 540, 420, 14);
    bg.lineStyle(3, 0xb89f78, 1);
    bg.strokeRoundedRect(-270, -216, 540, 420, 14);

    const header = this.add
      .text(0, -162, isFinalVictory ? 'THE WORLD IS UNFOLDED!' : 'LEVEL COMPLETE', {
        fontFamily: 'Georgia, serif',
        fontSize: isFinalVictory ? '30px' : '34px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);

    const sub = this.add
      .text(0, -118, `${level.id}: ${level.name}`, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '18px',
        color: '#5a4b68'
      })
      .setOrigin(0.5);

    const starsText = this.add
      .text(0, -56, '★'.repeat(this.stars) + '☆'.repeat(3 - this.stars), {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '48px',
        color: '#e59a28'
      })
      .setOrigin(0.5);

    const secs = (this.elapsedMs / 1000).toFixed(1);
    const stats = this.add
      .text(
        0,
        18,
        `Paper Shards: ${this.shardsCollected} / ${this.totalShards}\nCompletion Time: ${secs}s`,
        {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '19px',
          color: '#251d2e',
          align: 'center',
          lineSpacing: 8
        }
      )
      .setOrigin(0.5);

    card.add([bg, header, sub, starsText, stats]);

    if (isFinalVictory) {
      const victoryMsg = this.add
        .text(0, 82, 'You completed all 10 origami realms and restored harmony to The Final Fold!', {
          fontFamily: 'Georgia, serif',
          fontSize: '15px',
          fontStyle: 'italic',
          color: '#5a4b68',
          align: 'center',
          wordWrap: { width: 450 }
        })
        .setOrigin(0.5);
      card.add(victoryMsg);
    }

    if (!isFinalVictory) {
      this._addCardButton(card, 115, 145, 'NEXT LEVEL →', true, async () => {
        await crazyGamesManager.requestMidgameAd(
          () => audioManager.setAdPaused(true),
          () => audioManager.setAdPaused(false)
        );
        const nextIndex = this.levelIndex + 1;
        const { world: nextWorld } = getLevelMetaByGlobalIndex(nextIndex);
        if (nextWorld.id !== world.id) {
          this.scene.start('WorldTransitionScene', { levelIndex: nextIndex });
        } else {
          this.scene.start('GameScene', { levelIndex: nextIndex });
        }
      });
      this._addCardButton(card, -115, 145, 'REPLAY', false, () => {
        this.scene.start('GameScene', { levelIndex: this.levelIndex });
      });
    } else {
      this._addCardButton(card, 115, 145, 'MAIN MENU', true, () => {
        this.scene.start('MenuScene');
      });
      this._addCardButton(card, -115, 145, 'REPLAY', false, () => {
        this.scene.start('GameScene', { levelIndex: this.levelIndex });
      });
    }

    this.tweens.add({
      targets: card,
      scaleX: 1,
      scaleY: 1,
      duration: 420,
      ease: 'Back.easeOut'
    });
  }

  _addCardButton(parent, x, y, label, primary, onClick) {
    const c = this.add.container(x, y);
    const bg = this.add.graphics();
    bg.fillStyle(primary ? 0xf2b84b : 0xefe2ca, 1);
    bg.fillRoundedRect(-95, -22, 190, 44, 8);
    bg.lineStyle(2, primary ? 0x996314 : 0x9e8462, 1);
    bg.strokeRoundedRect(-95, -22, 190, 44, 8);
    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);
    c.add([bg, txt]);
    c.setSize(190, 44);
    c.setInteractive({ useHandCursor: true });
    c.on('pointerover', () => c.setScale(1.04));
    c.on('pointerout', () => c.setScale(1));
    c.on('pointerdown', () => {
      audioManager.playSfx('ui');
      onClick();
    });
    parent.add(c);
  }
}
