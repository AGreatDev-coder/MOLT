import gsap from 'gsap';
import { saveManager } from './SaveManager.js';
import { audioManager } from './AudioManager.js';
import { COSMETIC_SKINS } from '../data/collectibles.js';

class UIOverlayManager {
  constructor() {
    this.root = null;
  }

  _getRoot() {
    if (!this.root) this.root = document.getElementById('ui-overlay');
    return this.root;
  }

  clear() {
    const root = this._getRoot();
    if (root) root.innerHTML = '';
  }

  _mountPanel(html) {
    const root = this._getRoot();
    root.innerHTML = `<div class="paper-panel">${html}</div>`;
    const panel = root.querySelector('.paper-panel');
    gsap.fromTo(
      panel,
      { scale: 0.88, opacity: 0, y: 18 },
      { scale: 1, opacity: 1, y: 0, duration: 0.28, ease: 'back.out(1.4)' }
    );
    return panel;
  }

  showSettings(onClose) {
    const s = saveManager.getSettings();
    const panel = this._mountPanel(`
      <h2 class="paper-title">Settings</h2>
      <p class="paper-subtitle">Customize audio and visual performance</p>

      <div class="paper-slider-row">
        <label for="opt-master">Master Volume</label>
        <input id="opt-master" type="range" min="0" max="1" step="0.05" value="${s.masterVolume}" />
        <span id="val-master">${Math.round(s.masterVolume * 100)}%</span>
      </div>

      <div class="paper-slider-row">
        <label for="opt-music">Music Volume</label>
        <input id="opt-music" type="range" min="0" max="1" step="0.05" value="${s.musicVolume}" />
        <span id="val-music">${Math.round(s.musicVolume * 100)}%</span>
      </div>

      <div class="paper-slider-row">
        <label for="opt-sfx">Sound Effects</label>
        <input id="opt-sfx" type="range" min="0" max="1" step="0.05" value="${s.sfxVolume}" />
        <span id="val-sfx">${Math.round(s.sfxVolume * 100)}%</span>
      </div>

      <div class="paper-toggle-row">
        <span>Mute All Audio</span>
        <button id="btn-mute" class="paper-btn">${s.muted ? 'Muted' : 'Active'}</button>
      </div>

      <div class="paper-toggle-row">
        <span>Graphics Quality</span>
        <select id="opt-quality" class="paper-select">
          <option value="high" ${s.graphicsQuality === 'high' ? 'selected' : ''}>High (Full Particles)</option>
          <option value="medium" ${s.graphicsQuality === 'medium' ? 'selected' : ''}>Medium (Battery Saver)</option>
        </select>
      </div>

      <div class="btn-row">
        <button id="btn-reset-save" class="paper-btn danger">Reset Progress</button>
        <button id="btn-close-settings" class="paper-btn primary">Done</button>
      </div>
    `);

    const bindSlider = (id, valId, key) => {
      const el = panel.querySelector(`#${id}`);
      const val = panel.querySelector(`#${valId}`);
      el.addEventListener('input', () => {
        const v = parseFloat(el.value);
        val.textContent = `${Math.round(v * 100)}%`;
        saveManager.updateSettings({ [key]: v });
        audioManager.applySettings();
      });
    };

    bindSlider('opt-master', 'val-master', 'masterVolume');
    bindSlider('opt-music', 'val-music', 'musicVolume');
    bindSlider('opt-sfx', 'val-sfx', 'sfxVolume');

    const muteBtn = panel.querySelector('#btn-mute');
    muteBtn.addEventListener('click', () => {
      const next = !saveManager.getSettings().muted;
      saveManager.updateSettings({ muted: next });
      audioManager.applySettings();
      muteBtn.textContent = next ? 'Muted' : 'Active';
      audioManager.playSfx('ui');
    });

    panel.querySelector('#opt-quality').addEventListener('change', (e) => {
      saveManager.updateSettings({ graphicsQuality: e.target.value });
      audioManager.playSfx('ui');
    });

    panel.querySelector('#btn-reset-save').addEventListener('click', () => {
      if (confirm('Reset all unlocked levels, Paper Shards, and scores?')) {
        saveManager.resetProgress();
        audioManager.playSfx('ui');
        this.clear();
        if (onClose) onClose(true);
      }
    });

    panel.querySelector('#btn-close-settings').addEventListener('click', () => {
      audioManager.playSfx('ui');
      this.clear();
      if (onClose) onClose(false);
    });
  }

  showHowToPlay(onClose) {
    const panel = this._mountPanel(`
      <h2 class="paper-title">How To Play</h2>
      <p class="paper-subtitle">Fold your paper body to overcome puzzles and perils</p>

      <div class="controls-grid">
        <div class="control-card">
          <h4>Desktop Controls</h4>
          <p>
            <span class="key-badge">A</span> / <span class="key-badge">D</span> or <span class="key-badge">Arrows</span> Move<br/>
            <span class="key-badge">Space</span> Jump / Double Jump / Glide<br/>
            <span class="key-badge">Shift</span> or <span class="key-badge">1-4</span> Transform<br/>
            <span class="key-badge">E</span> Interact &nbsp; <span class="key-badge">R</span> Restart &nbsp; <span class="key-badge">ESC</span> Pause
          </p>
        </div>
        <div class="control-card">
          <h4>1. Origami Creature</h4>
          <p>Agile default form. Double-jump across ledges and push lightweight paper crates onto switches.</p>
        </div>
        <div class="control-card">
          <h4>2. Paper Ball (World 1-2+)</h4>
          <p>Roll at high speed, fit through narrow tunnels, smash fragile cracked walls, and press heavy switches.</p>
        </div>
        <div class="control-card">
          <h4>3. Paper Bird (World 2-1+)</h4>
          <p>Hold Jump to glide gracefully, flap in mid-air, and ride glowing wind updrafts.</p>
        </div>
        <div class="control-card">
          <h4>4. Paper Bridge (World 3-1+)</h4>
          <p>Unfold into a sturdy origami span so rolling stones and crates can cross chasms.</p>
        </div>
      </div>

      <div class="btn-row">
        <button id="btn-close-help" class="paper-btn primary">Got It!</button>
      </div>
    `);

    panel.querySelector('#btn-close-help').addEventListener('click', () => {
      audioManager.playSfx('ui');
      this.clear();
      if (onClose) onClose();
    });
  }

  showCosmetics(onClose) {
    const totalShards = saveManager.getTotalShards();
    const selected = saveManager.getSelectedSkin();

    const cards = COSMETIC_SKINS.map((skin) => {
      const unlocked = totalShards >= skin.requiredShards;
      const isSelected = selected === skin.id;
      return `
        <div class="cosmetic-card ${isSelected ? 'selected' : ''} ${unlocked ? '' : 'locked'}" data-skin="${skin.id}" data-unlocked="${unlocked}">
          <div class="cosmetic-swatch" style="background: linear-gradient(135deg, ${skin.primaryHex}, ${skin.accentHex});"></div>
          <strong>${skin.name}</strong>
          <p style="font-size:0.78rem;color:#5a4b68;margin-top:4px;">
            ${unlocked ? (isSelected ? 'Equipped' : 'Unlocked') : `Requires ${skin.requiredShards} Shards`}
          </p>
        </div>
      `;
    }).join('');

    const panel = this._mountPanel(`
      <h2 class="paper-title">Paper Styles</h2>
      <p class="paper-subtitle">Collected Paper Shards: <strong>${totalShards}</strong></p>
      <div class="cosmetics-grid">${cards}</div>
      <div class="btn-row">
        <button id="btn-close-cosmetics" class="paper-btn primary">Close</button>
      </div>
    `);

    panel.querySelectorAll('.cosmetic-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (card.dataset.unlocked !== 'true') return;
        const id = card.dataset.skin;
        saveManager.setSelectedSkin(id);
        audioManager.playSfx('fold');
        this.showCosmetics(onClose);
      });
    });

    panel.querySelector('#btn-close-cosmetics').addEventListener('click', () => {
      audioManager.playSfx('ui');
      this.clear();
      if (onClose) onClose();
    });
  }

  showCredits(onClose) {
    const panel = this._mountPanel(`
      <h2 class="paper-title">Credits</h2>
      <p class="paper-subtitle">MOLT — The Living Paper</p>
      <div class="control-card" style="text-align:center;margin-bottom:16px;">
        <p style="font-size:0.95rem;line-height:1.7;">
          <strong>Design, Art, Audio & Engineering</strong><br/>
          MOLT Origami Studio<br/><br/>
          <strong>Powered By</strong><br/>
          Phaser 3 • GSAP • Howler.js • Vite • CrazyGames SDK
        </p>
      </div>
      <div class="btn-row">
        <button id="btn-close-credits" class="paper-btn primary">Back</button>
      </div>
    `);

    panel.querySelector('#btn-close-credits').addEventListener('click', () => {
      audioManager.playSfx('ui');
      this.clear();
      if (onClose) onClose();
    });
  }
}

export const uiOverlay = new UIOverlayManager();
