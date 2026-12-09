import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { WORLDS, TOTAL_LEVELS } from '../data/worlds.js';
import { getSkinById } from '../data/collectibles.js';
import { BackgroundRenderer } from '../systems/BackgroundRenderer.js';
import { saveManager } from '../systems/SaveManager.js';
import { audioManager } from '../systems/AudioManager.js';
import { uiOverlay } from '../systems/UIOverlayManager.js';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    uiOverlay.clear();
    crazyGamesManager.gameplayStop();

    const unlockOnce = () => {
      audioManager.unlock();
      audioManager.playMusic('music_forest');
    };
    this.input.once('pointerdown', unlockOnce);
    this.input.keyboard.once('keydown', unlockOnce);
    audioManager.playMusic('music_forest');

    BackgroundRenderer.create(this, WORLDS[0].theme, 1);

    const fg = this.add.graphics().setDepth(-5);
    fg.fillStyle(0x3a5440, 1);
    fg.fillRect(0, GAME_HEIGHT - 96, GAME_WIDTH, 96);
    fg.fillStyle(0x5ea66a, 1);
    fg.fillRect(0, GAME_HEIGHT - 104, GAME_WIDTH, 16);

    this.add.image(155, GAME_HEIGHT - 168, 'deco_world1_a').setDepth(-6).setScale(1.1);
    this.add.image(1110, GAME_HEIGHT - 165, 'deco_world1_a').setDepth(-6).setScale(1.05);

    const skin = getSkinById(saveManager.getSelectedSkin());
    this.moltPreview = this.add
      .image(270, GAME_HEIGHT - 134, 'molt_creature_0')
      .setScale(1.45)
      .setTint(skin.primaryNum)
      .setDepth(2);

    this.tweens.add({
      targets: this.moltPreview,
      y: this.moltPreview.y - 6,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.add
      .text(GAME_WIDTH / 2, 118, 'MOLT', {
        fontFamily: 'Georgia, serif',
        fontSize: '86px',
        fontStyle: 'bold',
        color: '#fff8e8',
        stroke: '#2d1e38',
        strokeThickness: 10
      })
      .setOrigin(0.5)
      .setShadow(0, 6, '#140c1c', 12);

    this.add
      .text(GAME_WIDTH / 2, 182, 'THE LIVING PAPER', {
        fontFamily: 'Georgia, serif',
        fontSize: '26px',
        fontStyle: 'bold',
        letterSpacing: 6,
        color: '#ffd985',
        stroke: '#2d1e38',
        strokeThickness: 5
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 222, '"Fold Your World. Change Your Destiny."', {
        fontFamily: 'Georgia, serif',
        fontSize: '18px',
        fontStyle: 'italic',
        color: '#f5e6cc'
      })
      .setOrigin(0.5);

    const totalShards = saveManager.getTotalShards();
    this.shardText = this.add
      .text(GAME_WIDTH - 34, 30, `Paper Shards: ${totalShards}`, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#fff4d4',
        backgroundColor: '#2d1e38cc',
        padding: { x: 14, y: 8 }
      })
      .setOrigin(1, 0);

    const startY = 305;
    const gap = 58;

    this._makeButton(GAME_WIDTH / 2, startY, 'PLAY', true, () => {
      const targetLevel = Math.min(saveManager.data.unlockedLevelIndex, TOTAL_LEVELS - 1);
      this.scene.start('GameScene', { levelIndex: targetLevel });
    });

    this._makeButton(GAME_WIDTH / 2, startY + gap, 'WORLD SELECT', false, () => {
      this.scene.start('WorldSelectScene');
    });

    this._makeButton(GAME_WIDTH / 2, startY + gap * 2, 'PAPER STYLES', false, () => {
      uiOverlay.showCosmetics(() => {
        const updatedSkin = getSkinById(saveManager.getSelectedSkin());
        this.moltPreview.setTint(updatedSkin.primaryNum);
      });
    });

    this._makeButton(GAME_WIDTH / 2, startY + gap * 3, 'HOW TO PLAY', false, () => {
      uiOverlay.showHowToPlay();
    });

    this._makeButton(GAME_WIDTH / 2 - 115, startY + gap * 4, 'SETTINGS', false, () => {
      uiOverlay.showSettings((wasReset) => {
        if (wasReset) this.scene.restart();
      });
    }, 210);

    this._makeButton(GAME_WIDTH / 2 + 115, startY + gap * 4, 'CREDITS', false, () => {
      uiOverlay.showCredits();
    }, 210);
  }

  _makeButton(x, y, label, primary, onClick, width = 280) {
    const h = 46;
    const container = this.add.container(x, y);

    const bg = this.add.graphics();
    const drawBg = (hover) => {
      bg.clear();
      const fill = primary ? (hover ? 0xffe08a : 0xf2b84b) : hover ? 0xfffaf0 : 0xf5e8d0;
      const border = primary ? 0x996314 : 0x9e8462;
      bg.fillStyle(0x1b1224, 0.35);
      bg.fillRoundedRect(-width / 2, -h / 2 + 5, width, h, 8);
      bg.fillStyle(fill, 1);
      bg.fillRoundedRect(-width / 2, -h / 2, width, h, 8);
      bg.lineStyle(2.5, border, 1);
      bg.strokeRoundedRect(-width / 2, -h / 2, width, h, 8);
    };
    drawBg(false);

    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '19px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);

    container.add([bg, txt]);
    container.setSize(width, h);
    container.setInteractive({ useHandCursor: true });

    container.on('pointerover', () => {
      drawBg(true);
      container.setScale(1.03);
    });
    container.on('pointerout', () => {
      drawBg(false);
      container.setScale(1);
    });
    container.on('pointerdown', () => {
      audioManager.unlock();
      audioManager.playSfx('ui');
      onClick();
    });

    return container;
  }
}
