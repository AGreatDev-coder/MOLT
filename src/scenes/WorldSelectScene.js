import Phaser from 'phaser';
import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { WORLDS } from '../data/worlds.js';
import { BackgroundRenderer } from '../systems/BackgroundRenderer.js';
import { saveManager } from '../systems/SaveManager.js';
import { audioManager } from '../systems/AudioManager.js';

export class WorldSelectScene extends Phaser.Scene {
  constructor() {
    super('WorldSelectScene');
    this.selectedWorldIndex = 0;
  }

  init(data) {
    if (typeof data?.worldIndex === 'number') {
      this.selectedWorldIndex = data.worldIndex;
    }
  }

  create() {
    const world = WORLDS[this.selectedWorldIndex] || WORLDS[0];
    BackgroundRenderer.create(this, world.theme, world.id);
    audioManager.playMusic(world.theme.musicKey);

    this.add
      .text(GAME_WIDTH / 2, 36, 'WORLD & LEVEL SELECT (10 REALMS)', {
        fontFamily: 'Georgia, serif',
        fontSize: '30px',
        fontStyle: 'bold',
        color: '#fff8e8',
        stroke: '#1e1429',
        strokeThickness: 6
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH - 28, 22, `Total Shards: ${saveManager.getTotalShards()}`, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#ffe89c',
        backgroundColor: '#1e1429cc',
        padding: { x: 12, y: 6 }
      })
      .setOrigin(1, 0);

    WORLDS.forEach((w, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const tabX = 160 + col * 240;
      const tabY = 86 + row * 48;
      const isSelected = idx === this.selectedWorldIndex;
      const isUnlocked =
        w.unlockedByDefault ||
        saveManager.isLevelUnlocked(w.levels[0].index) ||
        saveManager.getTotalShards() >= w.requiredShards;

      const tab = this.add.container(tabX, tabY);
      const bg = this.add.graphics();
      bg.fillStyle(isSelected ? 0xf2b84b : 0xf5e8d0, isUnlocked ? 1 : 0.65);
      bg.fillRoundedRect(-110, -19, 220, 38, 7);
      bg.lineStyle(2.5, isSelected ? 0xfff5d6 : 0x8f7756, 1);
      bg.strokeRoundedRect(-110, -19, 220, 38, 7);

      const shortTitle = w.name.replace('The ', '').slice(0, 20);
      const label = this.add
        .text(0, -5, `${w.id}. ${shortTitle}`, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#251d2e'
        })
        .setOrigin(0.5);

      const sub = this.add
        .text(0, 10, isUnlocked ? 'Unlocked' : `${w.requiredShards} Shards / Prev World`, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '10px',
          color: isUnlocked ? '#3a6340' : '#7a3333'
        })
        .setOrigin(0.5);

      tab.add([bg, label, sub]);
      tab.setSize(220, 38);
      tab.setInteractive({ useHandCursor: true });
      tab.on('pointerdown', () => {
        audioManager.playSfx('ui');
        this.scene.restart({ worldIndex: idx });
      });
    });

    const descBg = this.add.graphics();
    descBg.fillStyle(0xfbf4e4, 0.94);
    descBg.fillRoundedRect(100, 174, GAME_WIDTH - 200, 76, 10);
    descBg.lineStyle(2, 0xb89f78, 1);
    descBg.strokeRoundedRect(100, 174, GAME_WIDTH - 200, 76, 10);

    this.add
      .text(GAME_WIDTH / 2, 195, `World ${world.id}: ${world.name}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '21px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 224, world.description, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '14px',
        color: '#5a4b68',
        wordWrap: { width: GAME_WIDTH - 250 },
        align: 'center'
      })
      .setOrigin(0.5);

    const worldUnlocked =
      world.unlockedByDefault ||
      saveManager.isLevelUnlocked(world.levels[0].index) ||
      saveManager.getTotalShards() >= world.requiredShards;

    const lvlCount = world.levels.length;
    const spacing = 220;
    const startX = GAME_WIDTH / 2 - ((lvlCount - 1) * spacing) / 2;

    world.levels.forEach((lvl, i) => {
      const cardX = startX + i * spacing;
      const cardY = 418;
      const unlocked = worldUnlocked && (saveManager.isLevelUnlocked(lvl.index) || i === 0);
      const record = saveManager.getLevelRecord(lvl.index);

      const card = this.add.container(cardX, cardY);
      const cbg = this.add.graphics();
      cbg.fillStyle(0x160f1f, 0.35);
      cbg.fillRoundedRect(-92, -112, 184, 232, 10);
      cbg.fillStyle(unlocked ? 0xfbf4e4 : 0xd8ccb8, 1);
      cbg.fillRoundedRect(-92, -118, 184, 232, 10);
      cbg.lineStyle(2.5, unlocked ? 0xb89f78 : 0x8f8270, 1);
      cbg.strokeRoundedRect(-92, -118, 184, 232, 10);

      const numTxt = this.add
        .text(0, -82, lvl.id, {
          fontFamily: 'Georgia, serif',
          fontSize: '28px',
          fontStyle: 'bold',
          color: unlocked ? '#251d2e' : '#73687d'
        })
        .setOrigin(0.5);

      const nameTxt = this.add
        .text(0, -34, lvl.name, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#251d2e',
          align: 'center',
          wordWrap: { width: 160 }
        })
        .setOrigin(0.5);

      const starsCount = record?.stars || 0;
      const starsStr = '★'.repeat(starsCount) + '☆'.repeat(3 - starsCount);
      const starTxt = this.add
        .text(0, 18, unlocked ? starsStr : 'LOCKED', {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: unlocked ? '22px' : '15px',
          fontStyle: 'bold',
          color: unlocked ? '#e59a28' : '#7a3333'
        })
        .setOrigin(0.5);

      const shardTxt = this.add
        .text(0, 56, `Shards: ${record?.shards || 0} / ${lvl.totalShards}`, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '13px',
          color: '#5a4b68'
        })
        .setOrigin(0.5);

      const playPill = this.add.graphics();
      playPill.fillStyle(unlocked ? 0xf2b84b : 0xb3a592, 1);
      playPill.fillRoundedRect(-58, 76, 116, 28, 6);
      const playTxt = this.add
        .text(0, 90, unlocked ? 'PLAY' : 'LOCKED', {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#251d2e'
        })
        .setOrigin(0.5);

      card.add([cbg, numTxt, nameTxt, starTxt, shardTxt, playPill, playTxt]);

      if (unlocked) {
        card.setSize(184, 232);
        card.setInteractive({ useHandCursor: true });
        card.on('pointerover', () => card.setScale(1.04));
        card.on('pointerout', () => card.setScale(1));
        card.on('pointerdown', () => {
          audioManager.playSfx('ui');
          if (i === 0 && world.id > 1) {
            this.scene.start('WorldTransitionScene', { levelIndex: lvl.index });
          } else {
            this.scene.start('GameScene', { levelIndex: lvl.index });
          }
        });
      }
    });

    const backBtn = this.add.container(105, GAME_HEIGHT - 44);
    const bbg = this.add.graphics();
    bbg.fillStyle(0xf5e8d0, 1);
    bbg.fillRoundedRect(-75, -20, 150, 40, 8);
    bbg.lineStyle(2, 0x9e8462, 1);
    bbg.strokeRoundedRect(-75, -20, 150, 40, 8);
    const btxt = this.add
      .text(0, 0, '← MAIN MENU', {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);
    backBtn.add([bbg, btxt]);
    backBtn.setSize(150, 40);
    backBtn.setInteractive({ useHandCursor: true });
    backBtn.on('pointerdown', () => {
      audioManager.playSfx('ui');
      this.scene.start('MenuScene');
    });
  }
}
