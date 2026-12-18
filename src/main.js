import Phaser from 'phaser';
import { createPhaserConfig } from './config/gameConfig.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { WorldSelectScene } from './scenes/WorldSelectScene.js';
import { WorldTransitionScene } from './scenes/WorldTransitionScene.js';
import { GameScene } from './scenes/GameScene.js';
import { PauseScene } from './scenes/PauseScene.js';
import { LevelCompleteScene } from './scenes/LevelCompleteScene.js';

const showFatalError = (err) => {
  const overlay = document.getElementById('ui-overlay');
  if (!overlay || document.getElementById('boot-error')) return;
  const msg = err?.message || String(err || 'Unable to initialize game renderer.');
  overlay.innerHTML = `
    <div id="boot-error" class="paper-panel" style="max-width:460px;text-align:center;">
      <h2 class="paper-title">MOLT — Startup Error</h2>
      <p class="paper-subtitle" style="margin-bottom:14px;">${msg}</p>
      <button class="paper-btn primary" onclick="window.location.reload()">Reload Game</button>
    </div>
  `;
};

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

const bootGame = () => {
  try {
    new Phaser.Game(config);
  } catch (err) {
    showFatalError(err);
  }
};

window.addEventListener('error', (ev) => {
  if (!document.querySelector('#game-container canvas')) {
    showFatalError(ev.error || ev.message);
  }
});

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  bootGame();
} else {
  window.addEventListener('DOMContentLoaded', bootGame);
}
