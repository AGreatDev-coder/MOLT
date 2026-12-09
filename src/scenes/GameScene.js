import Phaser from 'phaser';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  PAPER_FORMS,
  FORM_META
} from '../config/gameConfig.js';
import { getLevelMetaByGlobalIndex } from '../data/worlds.js';
import { getLevelData } from '../data/levels.js';
import { BackgroundRenderer } from '../systems/BackgroundRenderer.js';
import { InputManager } from '../systems/InputManager.js';
import { TransformSystem } from '../entities/TransformSystem.js';
import { Molt } from '../entities/Molt.js';
import { saveManager } from '../systems/SaveManager.js';
import { audioManager } from '../systems/AudioManager.js';
import { crazyGamesManager } from '../systems/CrazyGamesManager.js';
import { uiOverlay } from '../systems/UIOverlayManager.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  init(data) {
    this.levelIndex = data?.levelIndex ?? 0;
  }

  create() {
    uiOverlay.clear();
    const { world, level: levelMeta } = getLevelMetaByGlobalIndex(this.levelIndex);
    this.worldMeta = world;
    this.levelMeta = levelMeta;
    this.levelData = getLevelData(this.levelIndex);
    this.levelStartTime = this.time.now;
    this.isFinishing = false;

    audioManager.playMusic(world.theme.musicKey);
    crazyGamesManager.gameplayStart();

    this.physics.world.setBounds(0, 0, this.levelData.width, this.levelData.height + 160);
    this.cameras.main.setBounds(0, 0, this.levelData.width, this.levelData.height);

    BackgroundRenderer.create(this, world.theme, world.id);

    this.platforms = this.physics.add.staticGroup();
    this.gates = this.physics.add.staticGroup();
    this.fragileWalls = this.physics.add.staticGroup();
    this.spikes = this.physics.add.staticGroup();
    this.movingPlatforms = this.physics.add.group({ allowGravity: false, immovable: true });
    this.fallingPlatforms = this.physics.add.group({ allowGravity: false, immovable: true });
    this.crates = this.physics.add.group();
    this.rollingStones = this.physics.add.group();
    this.bossOrbs = this.physics.add.group({ allowGravity: false });

    this.switches = [];
    this.windZones = [];
    this.shardItems = [];
    this.checkpoints = [];
    this.collectedInRun = 0;
    this.respawnPoint = { ...this.levelData.spawn };

    this._buildLevel();

    this.inputManager = new InputManager(this);
    this.transformSystem = new TransformSystem(this.levelIndex);
    this.molt = new Molt(this, this.respawnPoint.x, this.respawnPoint.y, this.transformSystem);

    this.cameras.main.startFollow(this.molt, true, 0.1, 0.1);

    this._setupCollisions();
    this._createHUD();
    this._createMobileControls();

    if (this.levelMeta.isBoss) {
      const bossBanner = this.add
        .text(GAME_WIDTH / 2, 130, `BOSS ENCOUNTER — ${this.levelMeta.name.toUpperCase()}`, {
          fontFamily: 'Georgia, serif',
          fontSize: '22px',
          fontStyle: 'bold',
          color: '#ffe885',
          backgroundColor: '#1b1224dd',
          padding: { x: 18, y: 8 }
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(32);

      this.time.delayedCall(3800, () => {
        if (bossBanner && bossBanner.scene) {
          this.tweens.add({ targets: bossBanner, alpha: 0, duration: 500, onComplete: () => bossBanner.destroy() });
        }
      });
    }

    this.events.on('form-changed', (newForm) => {
      this._updateFormWheel(newForm);
    });
  }

  _buildLevel() {
    const ld = this.levelData;
    const tileKey = `tile_world${ld.worldId}`;

    if (ld.decos) {
      ld.decos.forEach((d) => {
        this.add.image(d.x, d.y, d.key).setDepth(-2);
      });
    }

    ld.platforms.forEach((p) => {
      const ts = this.add.tileSprite(p.x + p.w / 2, p.y + p.h / 2, p.w, p.h, tileKey);
      ts.setDepth(1);
      this.physics.add.existing(ts, true);
      this.platforms.add(ts);
    });

    if (ld.movingPlatforms) {
      ld.movingPlatforms.forEach((mp) => {
        const plat = this.movingPlatforms.create(mp.x, mp.y, 'moving_plat');
        plat.setImmovable(true);
        plat.body.setAllowGravity(false);
        plat.setDepth(2);
        plat.prevX = mp.x;
        plat.prevY = mp.y;

        this.tweens.add({
          targets: plat,
          x: mp.x + mp.dx,
          y: mp.y + mp.dy,
          duration: mp.duration || 2200,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
      });
    }

    if (ld.fallingPlatforms) {
      ld.fallingPlatforms.forEach((fp) => {
        const plat = this.fallingPlatforms.create(fp.x, fp.y, 'falling_plat');
        plat.setImmovable(true);
        plat.body.setAllowGravity(false);
        plat.setDepth(2);
        plat.originX = fp.x;
        plat.originY = fp.y;
        plat.isTriggered = false;
      });
    }

    if (ld.winds) {
      ld.winds.forEach((w) => {
        const rect = new Phaser.Geom.Rectangle(w.x, w.y, w.w, w.h);
        this.windZones.push(rect);

        const g = this.add.graphics().setDepth(-1);
        g.fillStyle(0x9be7ff, 0.14);
        g.fillRoundedRect(w.x, w.y, w.w, w.h, 12);
        g.lineStyle(1.5, 0xc8f4ff, 0.35);
        g.strokeRoundedRect(w.x, w.y, w.w, w.h, 12);

        this.add.particles(w.x + w.w / 2, w.y + w.h, 'particle_glow', {
          x: { min: -w.w / 2 + 12, max: w.w / 2 - 12 },
          y: 0,
          speedY: { min: -220, max: -140 },
          scale: { start: 0.3, end: 0.05 },
          alpha: { start: 0.7, end: 0 },
          lifespan: (w.h / 180) * 1000,
          tint: 0xc2f3ff,
          frequency: 160
        }).setDepth(0);
      });
    }

    if (ld.crates) {
      ld.crates.forEach((c) => {
        const crate = this.crates.create(c.x, c.y, 'crate');
        crate.setDepth(5);
        crate.setDragX(1600);
        crate.setMaxVelocity(260, 700);
        crate.setBounce(0);
      });
    }

    if (ld.rollingStones) {
      ld.rollingStones.forEach((rs) => {
        const stone = this.rollingStones.create(rs.x, rs.y, 'molt_ball');
        stone.setTint(0xc7b299);
        stone.setScale(1.15);
        stone.setDepth(6);
        stone.setBounce(0.1);
        stone.originX = rs.x;
        stone.originY = rs.y;
        stone.targetVx = rs.vx || 170;
        stone.body.setVelocityX(stone.targetVx);
      });
    }

    if (ld.fragileWalls) {
      ld.fragileWalls.forEach((fw) => {
        const wall = this.fragileWalls.create(fw.x, fw.y + fw.h / 2, 'fragile_wall');
        wall.setDepth(4);
        wall.refreshBody();
      });
    }

    this.gateMap = new Map();
    if (ld.gates) {
      ld.gates.forEach((g) => {
        const gate = this.gates.create(g.x, g.y + g.h / 2, 'gate_closed');
        gate.setDepth(4);
        gate.gateId = g.id;
        gate.isOpen = false;
        gate.refreshBody();
        this.gateMap.set(g.id, gate);
      });
    }

    if (ld.switches) {
      ld.switches.forEach((sw) => {
        const spr = this.physics.add.staticSprite(sw.x, sw.y + 9, 'switch_up');
        spr.setDepth(3);
        spr.switchId = sw.id;
        spr.activated = false;
        this.switches.push(spr);
      });
    }

    if (ld.spikes) {
      const spikeKey = `spike_world${ld.worldId}`;
      ld.spikes.forEach((sp) => {
        for (let i = 0; i < sp.count; i++) {
          const s = this.spikes.create(sp.x + 24 + i * 48, sp.y - 12, spikeKey);
          s.setDepth(4);
          s.body.setSize(40, 14);
          s.body.setOffset(4, 10);
        }
      });
    }

    if (ld.checkpoints) {
      ld.checkpoints.forEach((cp) => {
        const spr = this.physics.add.staticSprite(cp.x, cp.y + 32, 'checkpoint_off');
        spr.setDepth(3);
        spr.activated = false;
        this.checkpoints.push(spr);
      });
    }

    ld.shards.forEach((sh, idx) => {
      const uid = `${ld.id}_${idx}`;
      const alreadyOwned = saveManager.hasShard(uid);
      const spr = this.physics.add.staticSprite(sh.x, sh.y, 'shard');
      spr.setDepth(6);
      spr.shardUid = uid;
      spr.collected = false;
      if (alreadyOwned) spr.setAlpha(0.55);

      this.tweens.add({
        targets: spr,
        y: sh.y - 7,
        duration: 1100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      this.shardItems.push(spr);
    });

    this.exitPortal = this.physics.add.staticSprite(ld.exit.x, ld.exit.y + 48, 'portal');
    this.exitPortal.setDepth(3);

    this.boss = null;
    this.bossSealsRemaining = 0;
    if (ld.boss) {
      this.bossSealsRemaining = 3;
      this.boss = this.physics.add.sprite(ld.boss.x, ld.boss.y, 'boss_king');
      this.boss.body.setAllowGravity(false);
      this.boss.setImmovable(true);
      this.boss.setDepth(8);
      this.boss.alive = true;

      this.tweens.add({
        targets: this.boss,
        x: { from: 460, to: 1460 },
        duration: 4200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });

      this.bossAttackTimer = this.time.addEvent({
        delay: 1900,
        loop: true,
        callback: () => {
          if (!this.boss || !this.boss.alive || !this.molt || this.molt.isDead) return;
          const orb = this.bossOrbs.create(this.boss.x, this.boss.y + 24, 'boss_orb');
          orb.setDepth(9);
          this.physics.moveToObject(orb, this.molt, 260);
          this.time.delayedCall(4500, () => {
            if (orb && orb.active) orb.destroy();
          });
        }
      });
    }
  }

  _setupCollisions() {
    this.physics.add.collider(this.molt, this.platforms);
    this.physics.add.collider(this.molt, this.gates);
    this.physics.add.collider(this.crates, this.platforms);
    this.physics.add.collider(this.crates, this.gates);
    this.physics.add.collider(this.crates, this.fragileWalls);
    this.physics.add.collider(this.rollingStones, this.platforms);
    this.physics.add.collider(this.rollingStones, this.gates);

    this.physics.add.collider(this.molt, this.movingPlatforms, (molt, plat) => {
      if (molt.body.touching.down && plat.body.touching.up) {
        const dx = plat.x - (plat.prevX ?? plat.x);
        molt.x += dx;
      }
    });

    this.physics.add.collider(this.molt, this.fallingPlatforms, (molt, plat) => {
      if (molt.body.touching.down && plat.body.touching.up && !plat.isTriggered) {
        plat.isTriggered = true;
        this.tweens.add({
          targets: plat,
          x: plat.x + 3,
          duration: 50,
          yoyo: true,
          repeat: 6,
          onComplete: () => {
            plat.body.enable = false;
            this.tweens.add({
              targets: plat,
              y: plat.y + 60,
              alpha: 0,
              duration: 260,
              onComplete: () => {
                this.time.delayedCall(2600, () => {
                  if (!plat.scene) return;
                  plat.x = plat.originX;
                  plat.y = plat.originY;
                  plat.alpha = 1;
                  plat.body.enable = true;
                  plat.isTriggered = false;
                });
              }
            });
          }
        });
      }
    });

    this.physics.add.collider(this.molt, this.crates, (molt, crate) => {
      if (molt.form === PAPER_FORMS.BRIDGE) return;
      if (molt.body.touching.left || molt.body.touching.right) {
        crate.body.setVelocityX(molt.body.velocity.x * 0.65);
      }
    });

    this.physics.add.collider(this.rollingStones, this.molt, (stone, molt) => {
      if (molt.form === PAPER_FORMS.BRIDGE) {
        stone.body.setVelocityX(stone.targetVx);
      }
    });

    this.physics.add.collider(this.molt, this.fragileWalls, (molt, wall) => {
      if (molt.form === PAPER_FORMS.BALL) {
        audioManager.playSfx('break');
        this.cameras.main.shake(120, 0.008);
        const burst = this.add.particles(wall.x, wall.y, 'particle_paper', {
          speed: { min: 90, max: 240 },
          scale: { start: 1.1, end: 0 },
          rotate: { min: 0, max: 360 },
          lifespan: 500,
          quantity: 18,
          emitting: false
        });
        burst.setDepth(12);
        burst.explode(18);
        this.time.delayedCall(550, () => burst.destroy());
        wall.destroy();
      }
    });

    this.switches.forEach((sw) => {
      const activate = () => this._activateSwitch(sw);
      this.physics.add.overlap(this.molt, sw, activate);
      this.physics.add.overlap(this.crates, sw, activate);
      this.physics.add.overlap(this.rollingStones, sw, activate);
    });

    this.physics.add.overlap(this.molt, this.spikes, () => this._hurtMolt());
    this.physics.add.overlap(this.molt, this.bossOrbs, (molt, orb) => {
      orb.destroy();
      this._hurtMolt();
    });

    this.checkpoints.forEach((cp) => {
      this.physics.add.overlap(this.molt, cp, () => {
        if (cp.activated) return;
        cp.activated = true;
        cp.setTexture('checkpoint_on');
        this.respawnPoint = { x: cp.x, y: cp.y - 40 };
        audioManager.playSfx('checkpoint');
        const glow = this.add.particles(cp.x, cp.y - 16, 'particle_glow', {
          speed: { min: 30, max: 90 },
          scale: { start: 0.5, end: 0 },
          lifespan: 450,
          tint: 0xffe885,
          quantity: 10,
          emitting: false
        });
        glow.explode(10);
        this.time.delayedCall(500, () => glow.destroy());
      });
    });

    this.shardItems.forEach((sh) => {
      this.physics.add.overlap(this.molt, sh, () => {
        if (sh.collected) return;
        sh.collected = true;
        this.collectedInRun++;
        saveManager.collectShard(sh.shardUid);
        audioManager.playSfx('shard');
        this.hudShardText.setText(`Shards: ${this.collectedInRun} / ${this.levelMeta.totalShards}`);

        const burst = this.add.particles(sh.x, sh.y, 'particle_glow', {
          speed: { min: 50, max: 140 },
          scale: { start: 0.6, end: 0 },
          lifespan: 420,
          tint: 0xffe680,
          quantity: 12,
          emitting: false
        });
        burst.explode(12);
        this.time.delayedCall(460, () => burst.destroy());
        sh.destroy();
      });
    });

    this.physics.add.overlap(this.molt, this.exitPortal, () => {
      if (this.isFinishing || this.molt.isDead) return;
      if (this.boss && this.boss.alive) return;
      this._completeLevel();
    });
  }

  _activateSwitch(sw) {
    if (sw.activated) return;
    sw.activated = true;
    sw.setTexture('switch_down');
    audioManager.playSfx('switch');

    if (sw.switchId === 'boss_seal' && this.boss && this.boss.alive) {
      this.bossSealsRemaining--;
      this.cameras.main.shake(180, 0.01);
      this.tweens.add({
        targets: this.boss,
        alpha: 0.35,
        duration: 100,
        yoyo: true,
        repeat: 3
      });

      if (this.bossSealsRemaining <= 0) {
        this.boss.alive = false;
        audioManager.playSfx('victory');
        const boom = this.add.particles(this.boss.x, this.boss.y, 'particle_paper', {
          speed: { min: 100, max: 320 },
          scale: { start: 1.3, end: 0 },
          rotate: { min: 0, max: 360 },
          lifespan: 800,
          tint: 0xf2b84b,
          quantity: 35,
          emitting: false
        });
        boom.explode(35);
        this.time.delayedCall(850, () => boom.destroy());
        this.boss.destroy();
        this._openGate('boss_gate');
      }
      return;
    }

    this._openGate(sw.switchId);
  }

  _openGate(gateId) {
    const gate = this.gateMap.get(gateId);
    if (!gate || gate.isOpen) return;
    gate.isOpen = true;
    gate.body.enable = false;
    this.tweens.add({
      targets: gate,
      y: gate.y - 110,
      alpha: 0,
      duration: 380,
      ease: 'Cubic.easeOut'
    });
  }

  _hurtMolt() {
    if (this.molt.isDead || this.molt.invulnerableTimer > 0) return;
    this.molt.isDead = true;
    audioManager.playSfx('hurt');
    this.cameras.main.shake(180, 0.012);

    const burst = this.add.particles(this.molt.x, this.molt.y, 'particle_paper', {
      speed: { min: 80, max: 200 },
      scale: { start: 1, end: 0 },
      lifespan: 420,
      quantity: 14,
      emitting: false
    });
    burst.explode(14);
    this.molt.setVisible(false);
    this.molt.body.setVelocity(0, 0);

    this.time.delayedCall(450, () => {
      burst.destroy();
      this.molt.setPosition(this.respawnPoint.x, this.respawnPoint.y);
      this.molt.setVisible(true);
      this.molt.isDead = false;
      this.molt.invulnerableTimer = 900;
      this.transformSystem.selectByIndex(0);
      this.molt.applyFormPhysics(PAPER_FORMS.CREATURE, true);
      this._updateFormWheel(PAPER_FORMS.CREATURE);
    });
  }

  _completeLevel() {
    this.isFinishing = true;
    audioManager.playSfx('victory');
    const elapsedMs = Math.round(this.time.now - this.levelStartTime);
    const stars = saveManager.completeLevel(
      this.levelIndex,
      this.collectedInRun,
      this.levelMeta.totalShards,
      elapsedMs
    );

    this.time.delayedCall(420, () => {
      this.scene.start('LevelCompleteScene', {
        levelIndex: this.levelIndex,
        shardsCollected: this.collectedInRun,
        totalShards: this.levelMeta.totalShards,
        stars,
        elapsedMs
      });
    });
  }

  _createHUD() {

    const hudBg = this.add.graphics().setScrollFactor(0).setDepth(30);
    hudBg.fillStyle(0x1b1224, 0.72);
    hudBg.fillRoundedRect(16, 14, 270, 62, 10);
    hudBg.lineStyle(1.5, 0xf2b84b, 0.5);
    hudBg.strokeRoundedRect(16, 14, 270, 62, 10);

    this.add
      .text(30, 24, `${this.levelMeta.id}: ${this.levelMeta.name}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#fff4d4'
      })
      .setScrollFactor(0)
      .setDepth(31);

    this.hudShardText = this.add
      .text(30, 48, `Shards: 0 / ${this.levelMeta.totalShards}`, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#ffd97d'
      })
      .setScrollFactor(0)
      .setDepth(31);

    this.progressBg = this.add.graphics().setScrollFactor(0).setDepth(30);
    this.progressBg.fillStyle(0x1b1224, 0.65);
    this.progressBg.fillRoundedRect(GAME_WIDTH / 2 - 120, 22, 240, 10, 5);
    this.progressFill = this.add.graphics().setScrollFactor(0).setDepth(31);

    this._makeHudIconBtn(GAME_WIDTH - 42, 38, 'II', () => this._openPause());
    this._makeHudIconBtn(GAME_WIDTH - 92, 38, 'R', () => {
      audioManager.playSfx('ui');
      this.scene.restart({ levelIndex: this.levelIndex });
    });

    if (this.levelData.tutorialHint) {
      const hint = this.add
        .text(GAME_WIDTH / 2, 72, this.levelData.tutorialHint, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '15px',
          fontWeight: 'bold',
          color: '#251d2e',
          backgroundColor: '#fbf4e4ee',
          padding: { x: 16, y: 8 }
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(31);

      this.time.delayedCall(6500, () => {
        if (hint && hint.scene) {
          this.tweens.add({ targets: hint, alpha: 0, duration: 500, onComplete: () => hint.destroy() });
        }
      });
    }

    this.formButtons = [];
    const forms = this.transformSystem.availableForms;
    const totalW = forms.length * 108;
    const startX = GAME_WIDTH / 2 - totalW / 2 + 54;

    forms.forEach((fId, idx) => {
      const meta = FORM_META[fId];
      const bx = startX + idx * 108;
      const by = GAME_HEIGHT - 36;
      const c = this.add.container(bx, by).setScrollFactor(0).setDepth(32);

      const bg = this.add.graphics();
      const txt = this.add
        .text(0, 0, `${meta.keyHint}: ${meta.shortName}`, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#251d2e'
        })
        .setOrigin(0.5);

      c.add([bg, txt]);
      c.setSize(98, 36);
      c.setInteractive({ useHandCursor: true });
      c.on('pointerdown', () => {
        const next = this.transformSystem.selectByIndex(idx);
        if (next) {
          this.molt.applyFormPhysics(next);
          this._updateFormWheel(next);
        }
      });

      this.formButtons.push({ id: fId, container: c, bg, txt });
    });

    this._updateFormWheel(this.transformSystem.getCurrentForm());
  }

  _updateFormWheel(activeForm) {
    this.formButtons.forEach((fb) => {
      const active = fb.id === activeForm;
      fb.bg.clear();
      fb.bg.fillStyle(active ? 0xf2b84b : 0xf5e8d0, active ? 1 : 0.85);
      fb.bg.fillRoundedRect(-48, -18, 96, 36, 7);
      fb.bg.lineStyle(2, active ? 0xffffff : 0x8c7353, 1);
      fb.bg.strokeRoundedRect(-48, -18, 96, 36, 7);
      fb.container.setScale(active ? 1.08 : 0.96);
    });
  }

  _makeHudIconBtn(x, y, label, onClick) {
    const c = this.add.container(x, y).setScrollFactor(0).setDepth(32);
    const bg = this.add.graphics();
    bg.fillStyle(0xfbf4e4, 0.92);
    bg.fillRoundedRect(-18, -18, 36, 36, 7);
    bg.lineStyle(2, 0x9e8462, 1);
    bg.strokeRoundedRect(-18, -18, 36, 36, 7);
    const t = this.add
      .text(0, 0, label, {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#251d2e'
      })
      .setOrigin(0.5);
    c.add([bg, t]);
    c.setSize(36, 36);
    c.setInteractive({ useHandCursor: true });
    c.on('pointerdown', onClick);
  }

  _createMobileControls() {
    const isTouch = this.sys.game.device.input.touch || window.innerWidth < 960;
    if (!isTouch) return;

    const makeTouchBtn = (x, y, label, w, h, onDown, onUp) => {
      const c = this.add.container(x, y).setScrollFactor(0).setDepth(35).setAlpha(0.75);
      const bg = this.add.graphics();
      bg.fillStyle(0x251d2e, 0.72);
      bg.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
      bg.lineStyle(2, 0xf2b84b, 0.85);
      bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
      const t = this.add
        .text(0, 0, label, {
          fontFamily: 'Trebuchet MS, sans-serif',
          fontSize: '18px',
          fontStyle: 'bold',
          color: '#fff4d4'
        })
        .setOrigin(0.5);
      c.add([bg, t]);
      c.setSize(w, h);
      c.setInteractive();
      c.on('pointerdown', onDown);
      c.on('pointerup', onUp);
      c.on('pointerout', onUp);
    };

    makeTouchBtn(82, GAME_HEIGHT - 86, '◀', 76, 68, () => (this.inputManager.touch.left = true), () => (this.inputManager.touch.left = false));
    makeTouchBtn(176, GAME_HEIGHT - 86, '▶', 76, 68, () => (this.inputManager.touch.right = true), () => (this.inputManager.touch.right = false));
    makeTouchBtn(
      GAME_WIDTH - 86,
      GAME_HEIGHT - 86,
      'JUMP',
      88,
      72,
      () => {
        this.inputManager.touch.jumpHeld = true;
        this.inputManager.touch.jumpJustPressed = true;
      },
      () => {
        this.inputManager.touch.jumpHeld = false;
      }
    );
    makeTouchBtn(
      GAME_WIDTH - 190,
      GAME_HEIGHT - 86,
      'FOLD',
      82,
      64,
      () => {
        this.inputManager.touch.transformJustPressed = true;
      },
      () => {}
    );
  }

  _openPause() {
    audioManager.playSfx('ui');
    this.scene.pause();
    this.scene.launch('PauseScene', { levelIndex: this.levelIndex });
  }

  update(_time, dtMs) {
    if (this.inputManager.isPauseJustPressed()) {
      this._openPause();
      return;
    }
    if (this.inputManager.isRestartJustPressed()) {
      this.scene.restart({ levelIndex: this.levelIndex });
      return;
    }

    this.movingPlatforms.children.iterate((plat) => {
      if (plat) plat.prevX = plat.x;
    });

    this.rollingStones.children.iterate((stone) => {
      if (!stone) return;
      stone.rotation += (stone.body.velocity.x * (dtMs / 1000)) / 18;
      if (Math.abs(stone.body.velocity.x) < 40 && stone.body.blocked.down) {
        stone.body.setVelocityX(stone.targetVx);
      }
      if (stone.y > this.levelData.height + 80) {
        stone.setPosition(stone.originX, stone.originY);
        stone.body.setVelocity(stone.targetVx, 0);
      }
    });

    let inWind = false;
    for (const wz of this.windZones) {
      if (wz.contains(this.molt.x, this.molt.y)) {
        inWind = true;
        break;
      }
    }

    this.molt.update(dtMs, this.inputManager, inWind);

    if (this.molt.y > this.levelData.height + 60) {
      this._hurtMolt();
    }

    const pct = Phaser.Math.Clamp(this.molt.x / this.levelData.exit.x, 0, 1);
    this.progressFill.clear();
    this.progressFill.fillStyle(0xf2b84b, 1);
    this.progressFill.fillRoundedRect(GAME_WIDTH / 2 - 120, 22, Math.max(10, 240 * pct), 10, 5);
  }
}
