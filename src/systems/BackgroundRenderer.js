import { GAME_WIDTH, GAME_HEIGHT } from '../config/gameConfig.js';
import { saveManager } from './SaveManager.js';
import { ArtGenerator } from './ArtGenerator.js';

export class BackgroundRenderer {
  static create(scene, worldTheme, worldId = 1) {
    ArtGenerator.ensureWorldAssets(scene, worldId);
    const quality = saveManager.getSettings().graphicsQuality;
    const isHigh = quality === 'high';

    const sky = scene.add.graphics().setScrollFactor(0).setDepth(-60);
    sky.fillGradientStyle(
      worldTheme.skyTop,
      worldTheme.skyTop,
      worldTheme.skyBottom,
      worldTheme.skyBottom,
      1
    );
    sky.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    sky.fillStyle(worldTheme.skyMid, 0.38);
    sky.fillRect(0, GAME_HEIGHT * 0.22, GAME_WIDTH, GAME_HEIGHT * 0.45);

    const sunX = worldId % 2 === 0 ? GAME_WIDTH * 0.76 : GAME_WIDTH * 0.7;
    const sunY = worldId === 6 ? 120 : 165;
    const halo = scene.add.graphics().setScrollFactor(0.02).setDepth(-55);
    halo.fillStyle(worldTheme.sunColor, 0.1);
    halo.fillCircle(sunX, sunY, 175);
    halo.fillStyle(worldTheme.sunColor, 0.22);
    halo.fillCircle(sunX, sunY, 105);
    halo.fillStyle(worldTheme.sunColor, 0.85);
    halo.fillCircle(sunX, sunY, 48);

    if ([1, 2, 3, 8, 10].includes(worldId)) {
      const rays = scene.add.graphics().setScrollFactor(0.05).setDepth(-52);
      rays.fillStyle(worldTheme.accentGlow, worldId === 10 ? 0.14 : 0.08);
      for (let i = 0; i < 4; i++) {
        const rx = 160 + i * 290;
        rays.fillTriangle(rx, 0, rx + 90, 0, rx + 260, GAME_HEIGHT);
      }
      scene.tweens.add({
        targets: rays,
        alpha: { from: 0.55, to: 1 },
        duration: 3200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    this._createParallaxLayer(scene, worldTheme.mountainFar, 0.08, -48, 370, 145, 3200, worldId);
    this._createParallaxLayer(scene, worldTheme.mountainMid, 0.18, -42, 450, 115, 3200, worldId);
    this._createParallaxLayer(scene, worldTheme.mountainNear, 0.3, -36, 530, 90, 3200, worldId);
    this._createHorizonAccentLayer(scene, worldTheme, 0.44, -30, worldId);

    this._addWorldBehaviors(scene, worldTheme, worldId, isHigh);
  }

  static _createParallaxLayer(scene, color, scrollFactor, depth, baseY, amp, spanWidth, worldId) {
    const g = scene.add.graphics().setScrollFactor(scrollFactor).setDepth(depth);
    g.fillStyle(color, 1);
    g.beginPath();
    g.moveTo(-240, GAME_HEIGHT + 40);

    let x = -240;
    let i = 0;
    while (x < spanWidth) {
      if (worldId === 4 || worldId === 8) {

        const w = 110 + (i % 3) * 40;
        const h = baseY - (i % 2 === 0 ? amp : amp * 0.5);
        g.lineTo(x, h);
        g.lineTo(x + w, h);
        x += w;
      } else if (worldId === 7) {

        const step = 120 + (i % 3) * 35;
        g.lineTo(x + step * 0.3, baseY - amp * (i % 2 === 0 ? 1.1 : 0.4));
        g.lineTo(x + step * 0.7, baseY - amp * 0.2);
        g.lineTo(x + step, baseY + 12);
        x += step;
      } else {

        const step = 140 + (i % 3) * 45;
        const peakY = baseY - (i % 2 === 0 ? amp : amp * 0.55);
        g.lineTo(x + step * 0.5, peakY);
        g.lineTo(x + step, baseY + 16);
        x += step;
      }
      i++;
    }
    g.lineTo(spanWidth + 240, GAME_HEIGHT + 40);
    g.closePath();
    g.fillPath();
    g.lineStyle(1.5, 0xffffff, 0.1);
    g.strokePath();
  }

  static _createHorizonAccentLayer(scene, theme, scrollFactor, depth, worldId) {
    const g = scene.add.graphics().setScrollFactor(scrollFactor).setDepth(depth);
    if (worldId === 2 || worldId === 6) {

      g.fillStyle(theme.accentGlow, 0.16);
      g.fillRect(-200, GAME_HEIGHT - 86, 3600, 86);
      scene.tweens.add({
        targets: g,
        alpha: { from: 0.5, to: 1 },
        duration: 2400,
        yoyo: true,
        repeat: -1
      });
    } else if (worldId === 5) {

      g.fillStyle(0xffffff, 0.14);
      g.fillRect(-200, GAME_HEIGHT - 74, 3600, 74);
    }
  }

  static _addWorldBehaviors(scene, theme, worldId, isHigh) {
    const propKeyA = `deco_world${worldId}_a`;
    const propKeyB = `deco_world${worldId}_b`;

    const count = isHigh ? 7 : 4;
    for (let i = 0; i < count; i++) {
      const px = 140 + i * 320;
      const py = worldId === 3 || worldId === 9 || worldId === 10 ? 110 + (i % 3) * 70 : 540 - (i % 2) * 35;
      const img = scene.add
        .image(px, py, i % 2 === 0 ? propKeyA : propKeyB)
        .setScrollFactor(0.35)
        .setDepth(-24)
        .setAlpha(worldId === 5 || worldId === 2 ? 0.72 : 0.85)
        .setScale(0.75 + (i % 3) * 0.15);

      if (worldId === 4 && i % 2 === 0) {

        scene.tweens.add({
          targets: img,
          angle: i % 4 === 0 ? 360 : -360,
          duration: 12000,
          repeat: -1
        });
      } else if (worldId === 9 && i % 2 === 1) {

        scene.tweens.add({
          targets: img,
          angle: 360,
          duration: 18000,
          repeat: -1
        });
      } else if (worldId === 10) {

        scene.tweens.add({
          targets: img,
          angle: 360,
          scale: img.scale * 1.12,
          duration: 9000,
          yoyo: true,
          repeat: -1
        });
      } else {

        scene.tweens.add({
          targets: img,
          y: img.y + (worldId === 6 ? -18 : 10),
          x: img.x + (worldId === 3 ? 65 : 0),
          duration: 5000 + i * 600,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
      }
    }

    const pKey =
      worldId === 1
        ? 'particle_leaf'
        : worldId === 4
          ? 'particle_gear'
          : worldId === 6 || worldId === 9
            ? 'particle_page'
            : worldId === 7 || worldId === 10
              ? 'particle_paper'
              : 'particle_glow';

    const maxP = isHigh ? 26 : 12;
    const isRising = worldId === 4 || worldId === 6 || worldId === 10;

    scene.add
      .particles(0, 0, pKey, {
        x: { min: 0, max: GAME_WIDTH },
        y: isRising ? GAME_HEIGHT + 15 : worldId === 2 || worldId === 5 || worldId === 7 ? { min: 0, max: GAME_HEIGHT } : -15,
        lifespan: worldId === 6 ? 8500 : 6200,
        speedY: isRising ? { min: -45, max: -18 } : worldId === 1 || worldId === 8 ? { min: 22, max: 52 } : { min: -16, max: 16 },
        speedX: worldId === 3 ? { min: 25, max: 60 } : { min: -22, max: 22 },
        scale: pKey === 'particle_glow' ? { start: 0.38, end: 0.05 } : { start: 0.75, end: 0.3 },
        rotate: { min: 0, max: 360 },
        alpha: { start: 0.78, end: 0 },
        tint: theme.accentGlow,
        frequency: isHigh ? 240 : 480,
        maxParticles: maxP
      })
      .setScrollFactor(0)
      .setDepth(-18);
  }
}
