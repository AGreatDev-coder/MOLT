import Phaser from 'phaser';
import { createPhaserConfig } from './config/gameConfig.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { WorldSelectScene } from './scenes/WorldSelectScene.js';
import { GameScene } from './scenes/GameScene.js';
import { PauseScene } from './scenes/PauseScene.js';
import { LevelCompleteScene } from './scenes/LevelCompleteScene.js';
import { WorldTransitionScene } from './scenes/WorldTransitionScene.js';

const config = createPhaserConfig([
  BootScene,
  PreloadScene,
  MenuScene,
  WorldSelectScene,
  WorldTransitionScene,
  GameScene,
  PauseScene,
  LevelCompleteScene
]);

window.addEventListener('load', () => {
  new Phaser.Game(config);
});
