import Phaser from 'phaser';
import { PAPER_FORMS } from '../config/gameConfig.js';
import { getSkinById } from '../data/collectibles.js';
import { saveManager } from '../systems/SaveManager.js';
import { audioManager } from '../systems/AudioManager.js';

export class Molt extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, transformSystem) {
    super(scene, x, y, 'molt_creature_0');
    this.scene = scene;
    this.transformSystem = transformSystem;
    this.skin = getSkinById(saveManager.getSelectedSkin());

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(10);
    this.setTint(this.skin.primaryNum);
    this.setCollideWorldBounds(false);

    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.doubleJumpAvailable = true;
    this.birdFlapsLeft = 3;
    this.wasGrounded = false;
    this.stepTimer = 0;
    this.animTimer = 0;
    this.animFrame = 0;
    this.isDead = false;
    this.invulnerableTimer = 0;

    this.applyFormPhysics(PAPER_FORMS.CREATURE, true);
  }

  get form() {
    return this.transformSystem.getCurrentForm();
  }

  applyFormPhysics(form, silent = false) {
    const prevBottom = this.body.bottom;

    this.body.setAllowGravity(true);
    this.body.setImmovable(false);
    this.setRotation(0);

    if (form === PAPER_FORMS.CREATURE) {
      this.setTexture('molt_creature_0');
      this.body.setSize(26, 44);
      this.body.setOffset(11, 6);
      this.body.setMaxVelocity(300, 820);
      this.body.setDragX(1800);
      this.body.setBounce(0);
    } else if (form === PAPER_FORMS.BALL) {
      this.setTexture('molt_ball');
      this.body.setSize(28, 28);
      this.body.setOffset(4, 4);
      this.body.setMaxVelocity(480, 860);
      this.body.setDragX(320);
      this.body.setBounce(0.15);
    } else if (form === PAPER_FORMS.BIRD) {
      this.setTexture('molt_bird_0');
      this.body.setSize(40, 24);
      this.body.setOffset(7, 8);
      this.body.setMaxVelocity(340, 600);
      this.body.setDragX(750);
      this.body.setBounce(0);
    } else if (form === PAPER_FORMS.BRIDGE) {
      this.setTexture('molt_bridge');
      this.body.setSize(124, 24);
      this.body.setOffset(2, 2);
      this.body.setVelocity(0, 0);
      this.body.setAllowGravity(false);
      this.body.setImmovable(true);
      this.body.setMaxVelocity(0, 0);
    }

    if (!silent) {
      this.y = prevBottom - this.body.halfHeight - (form === PAPER_FORMS.CREATURE ? 8 : 2);
      audioManager.playSfx('fold');
      this._spawnFoldBurst();
      this.scene.tweens.add({
        targets: this,
        scaleX: { from: 0.45, to: 1 },
        scaleY: { from: 1.35, to: 1 },
        duration: 180,
        ease: 'Back.easeOut'
      });
    }
  }

  _spawnFoldBurst() {
    const emitter = this.scene.add.particles(this.x, this.y, 'particle_paper', {
      speed: { min: 60, max: 180 },
      scale: { start: 0.9, end: 0 },
      rotate: { min: 0, max: 360 },
      lifespan: 380,
      tint: this.skin.accentNum,
      quantity: 10,
      emitting: false
    });
    emitter.setDepth(12);
    emitter.explode(10);
    this.scene.time.delayedCall(450, () => emitter.destroy());
  }

  update(dtMs, input, inWind = false) {
    if (this.isDead) return;

    const dt = dtMs / 1000;
    if (this.invulnerableTimer > 0) {
      this.invulnerableTimer -= dtMs;
      this.setAlpha(Math.floor(this.invulnerableTimer / 80) % 2 === 0 ? 0.55 : 1);
    } else {
      this.setAlpha(1);
    }

    const directIdx = input.getDirectFormKey();
    if (directIdx !== -1) {
      const next = this.transformSystem.selectByIndex(directIdx);
      if (next) {
        this.applyFormPhysics(next);
        this.scene.events.emit('form-changed', next);
      }
    } else if (input.isTransformJustPressed()) {
      const next = this.transformSystem.cycleNext();
      if (next) {
        this.applyFormPhysics(next);
        this.scene.events.emit('form-changed', next);
      }
    }

    const form = this.form;
    if (form === PAPER_FORMS.BRIDGE) {

      this.body.setVelocity(0, 0);
      return;
    }

    const grounded = this.body.blocked.down || this.body.touching.down;
    if (grounded && !this.wasGrounded) {
      audioManager.playSfx('land');
      this.doubleJumpAvailable = true;
      this.birdFlapsLeft = 3;
      this._spawnDust(4);
    }
    this.wasGrounded = grounded;

    if (grounded) {
      this.coyoteTimer = 115;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dtMs);
    }

    if (input.isJumpJustPressed()) {
      this.jumpBufferTimer = 125;
    } else {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dtMs);
    }

    const moveDir = (input.isRight() ? 1 : 0) - (input.isLeft() ? 1 : 0);
    if (moveDir !== 0) {
      this.setFlipX(moveDir < 0);
    }

    if (form === PAPER_FORMS.CREATURE) {
      const accel = grounded ? 2100 : 1450;
      this.body.setAccelerationX(moveDir * accel);
      this._handleCreatureJump(input);
      this._animateCreature(dtMs, grounded, moveDir);
    } else if (form === PAPER_FORMS.BALL) {
      const accel = grounded ? 1450 : 900;
      this.body.setAccelerationX(moveDir * accel);
      if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
        this.body.setVelocityY(-440);
        this.jumpBufferTimer = 0;
        this.coyoteTimer = 0;
        audioManager.playSfx('jump');
      }

      this.rotation += (this.body.velocity.x * dt) / 16;
    } else if (form === PAPER_FORMS.BIRD) {
      const accel = 1200;
      this.body.setAccelerationX(moveDir * accel);

      if (this.jumpBufferTimer > 0) {
        if (this.coyoteTimer > 0) {
          this.body.setVelocityY(-470);
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          audioManager.playSfx('jump');
        } else if (this.birdFlapsLeft > 0) {
          this.body.setVelocityY(-360);
          this.birdFlapsLeft--;
          this.jumpBufferTimer = 0;
          audioManager.playSfx('flap');
          this._spawnDust(3);
        }
      }

      if (input.isJumpHeld() && this.body.velocity.y > 0) {
        this.body.setVelocityY(Math.min(this.body.velocity.y, 110));
      }

      if (inWind) {
        this.body.setVelocityY(Math.max(this.body.velocity.y - 45, -420));
      }

      this._animateBird(dtMs, input.isJumpHeld());
    }
  }

  _handleCreatureJump(input) {
    if (this.jumpBufferTimer > 0) {
      if (this.coyoteTimer > 0) {
        this.body.setVelocityY(-575);
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        audioManager.playSfx('jump');
        this._spawnDust(5);
      } else if (this.doubleJumpAvailable) {
        this.body.setVelocityY(-520);
        this.doubleJumpAvailable = false;
        this.jumpBufferTimer = 0;
        audioManager.playSfx('doubleJump');
        this._spawnFoldBurst();
      }
    }

    if (!input.isJumpHeld() && this.body.velocity.y < -180) {
      this.body.setVelocityY(this.body.velocity.y * 0.88);
    }
  }

  _animateCreature(dtMs, grounded, moveDir) {
    if (!grounded) {
      this.setTexture('molt_creature_3');
      return;
    }
    if (moveDir !== 0 && Math.abs(this.body.velocity.x) > 35) {
      this.animTimer += dtMs;
      if (this.animTimer > 125) {
        this.animTimer = 0;
        this.animFrame = (this.animFrame + 1) % 2;
        this.setTexture(this.animFrame === 0 ? 'molt_creature_1' : 'molt_creature_2');
      }
      this.stepTimer += dtMs;
      if (this.stepTimer > 240) {
        this.stepTimer = 0;
        audioManager.playSfx('step');
      }
    } else {
      this.setTexture('molt_creature_0');
    }
  }

  _animateBird(dtMs, gliding) {
    this.animTimer += dtMs;
    const rate = gliding ? 260 : 140;
    if (this.animTimer > rate) {
      this.animTimer = 0;
      this.animFrame = (this.animFrame + 1) % 2;
      this.setTexture(this.animFrame === 0 ? 'molt_bird_0' : 'molt_bird_1');
    }
  }

  _spawnDust(count) {
    const emitter = this.scene.add.particles(this.x, this.body.bottom - 2, 'particle_glow', {
      speed: { min: 20, max: 70 },
      angle: { min: 190, max: 350 },
      scale: { start: 0.35, end: 0 },
      lifespan: 260,
      tint: 0xfbf4e4,
      quantity: count,
      emitting: false
    });
    emitter.setDepth(9);
    emitter.explode(count);
    this.scene.time.delayedCall(300, () => emitter.destroy());
  }
}
