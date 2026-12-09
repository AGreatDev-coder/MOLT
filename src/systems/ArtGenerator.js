export class ArtGenerator {
  static loadedWorldId = null;

  static generateAll(scene) {
    if (!scene.textures.exists('particle_glow')) {
      this._genParticles(scene);
      this._genMoltForms(scene);
      this._genInteractives(scene);
      this._genBoss(scene);
    }
    this.ensureWorldAssets(scene, 1);
  }

  static ensureWorldAssets(scene, worldId) {
    if (this.loadedWorldId && this.loadedWorldId !== worldId && this.loadedWorldId !== 1) {
      this._unloadWorldAssets(scene, this.loadedWorldId);
    }
    if (!scene.textures.exists(`tile_world${worldId}`)) {
      this._genWorldTile(scene, worldId);
      this._genWorldSpike(scene, worldId);
      this._genWorldDecorations(scene, worldId);
    }
    this.loadedWorldId = worldId;
  }

  static _unloadWorldAssets(scene, worldId) {
    const keys = [
      `tile_world${worldId}`,
      `spike_world${worldId}`,
      `deco_world${worldId}_a`,
      `deco_world${worldId}_b`,
      `deco_world${worldId}_c`
    ];
    for (const k of keys) {
      if (scene.textures.exists(k)) scene.textures.remove(k);
    }
  }

  static _makeCanvas(scene, key, w, h, drawFn) {
    if (scene.textures.exists(key)) scene.textures.remove(key);
    const tex = scene.textures.createCanvas(key, w, h);
    const ctx = tex.getContext();
    drawFn(ctx, w, h);
    tex.refresh();
    return tex;
  }

  static _addPaperGrain(ctx, w, h, alpha = 0.05) {
    ctx.save();
    for (let i = 0; i < (w * h) / 20; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(30,20,15,${alpha})`;
      ctx.fillRect(x, y, 1.5, 1.5);
    }
    ctx.restore();
  }

  static _drawPoly(ctx, pts, fill, stroke = null, lineWidth = 1.5) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }

  static _genParticles(scene) {
    this._makeCanvas(scene, 'particle_glow', 32, 32, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.4, 'rgba(255,245,215,0.65)');
      g.addColorStop(1, 'rgba(255,245,215,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    this._makeCanvas(scene, 'particle_paper', 16, 16, (ctx) => {
      this._drawPoly(ctx, [[8, 1], [15, 8], [8, 15], [1, 8]], '#fbf4e4', '#cbb38c', 1);
      this._drawPoly(ctx, [[8, 1], [15, 8], [8, 8]], 'rgba(255,255,255,0.45)');
    });

    this._makeCanvas(scene, 'particle_leaf', 20, 14, (ctx) => {
      this._drawPoly(ctx, [[1, 7], [10, 1], [19, 7], [10, 13]], '#f29e5c', '#9c5228', 1);
      ctx.beginPath();
      ctx.moveTo(1, 7);
      ctx.lineTo(19, 7);
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    this._makeCanvas(scene, 'particle_gear', 18, 18, (ctx) => {
      ctx.fillStyle = '#d49446';
      ctx.beginPath();
      ctx.arc(9, 9, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3b2416';
      ctx.beginPath();
      ctx.arc(9, 9, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    this._makeCanvas(scene, 'particle_page', 18, 14, (ctx) => {
      this._drawPoly(ctx, [[1, 3], [9, 1], [17, 3], [16, 12], [9, 10], [2, 12]], '#fff8e8', '#9aa8cc', 1);
    });
  }

  static _genMoltForms(scene) {
    const drawCreature = (ctx, pose) => {
      const bob = pose === 'run1' ? -2 : pose === 'run2' ? 1 : pose === 'jump' ? -3 : 0;
      const lean = pose === 'run1' ? 3 : pose === 'run2' ? 2 : 0;

      this._drawPoly(ctx, [[12, 32 + bob], [3, 24 + bob + (pose === 'jump' ? 4 : 0)], [8, 38 + bob], [18, 37 + bob]], '#e5a93c', '#8c5f19', 1.4);

      const leftFootX = pose === 'run1' ? 14 : pose === 'run2' ? 20 : 16;
      const rightFootX = pose === 'run1' ? 32 : pose === 'run2' ? 26 : 30;
      this._drawPoly(ctx, [[leftFootX, 41], [leftFootX + 6, 41], [leftFootX + 3, 49]], '#d8c29d', '#7a6345', 1.3);
      this._drawPoly(ctx, [[rightFootX, 41], [rightFootX + 6, 41], [rightFootX + 3, 49]], '#e8d7ba', '#7a6345', 1.3);

      this._drawPoly(ctx, [[14, 42 + bob], [24 + lean, 22 + bob], [36, 42 + bob]], '#efe3ca', '#8b7355', 1.5);
      this._drawPoly(ctx, [[24 + lean, 22 + bob], [36, 42 + bob], [24, 42 + bob]], '#fbf4e4');
      this._drawPoly(ctx, [[17, 25 + bob], [31 + lean, 25 + bob], [24 + lean, 32 + bob]], '#e5a93c', '#8c5f19', 1.2);

      this._drawPoly(ctx, [[13 + lean, 15 + bob], [10 + lean, 3 + bob], [21 + lean, 11 + bob]], '#e8d5b5', '#8b7355', 1.4);
      this._drawPoly(ctx, [[27 + lean, 11 + bob], [37 + lean, 3 + bob], [35 + lean, 16 + bob]], '#fbf4e4', '#8b7355', 1.4);
      this._drawPoly(ctx, [[12 + lean, 6 + bob], [14 + lean, 13 + bob], [18 + lean, 11 + bob]], '#e5a93c');
      this._drawPoly(ctx, [[35 + lean, 6 + bob], [33 + lean, 13 + bob], [29 + lean, 11 + bob]], '#f2be5c');

      this._drawPoly(ctx, [[12 + lean, 17 + bob], [24 + lean, 9 + bob], [37 + lean, 17 + bob], [24 + lean, 27 + bob]], '#fbf4e4', '#7a6345', 1.6);
      this._drawPoly(ctx, [[12 + lean, 17 + bob], [24 + lean, 27 + bob], [24 + lean, 9 + bob]], 'rgba(210,190,158,0.35)');

      const eyeY = 17 + bob;
      ctx.fillStyle = '#251d2e';
      ctx.beginPath();
      ctx.ellipse(20 + lean, eyeY, 2.2, 3, 0, 0, Math.PI * 2);
      ctx.ellipse(29 + lean, eyeY, 2.2, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(19 + lean, eyeY - 2, 1.5, 1.5);
      ctx.fillRect(28 + lean, eyeY - 2, 1.5, 1.5);
      this._addPaperGrain(ctx, 48, 52, 0.03);
    };

    this._makeCanvas(scene, 'molt_creature_0', 48, 52, (ctx) => drawCreature(ctx, 'idle'));
    this._makeCanvas(scene, 'molt_creature_1', 48, 52, (ctx) => drawCreature(ctx, 'run1'));
    this._makeCanvas(scene, 'molt_creature_2', 48, 52, (ctx) => drawCreature(ctx, 'run2'));
    this._makeCanvas(scene, 'molt_creature_3', 48, 52, (ctx) => drawCreature(ctx, 'jump'));

    this._makeCanvas(scene, 'molt_ball', 36, 36, (ctx) => {
      const cx = 18, cy = 18, r = 16;
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      this._drawPoly(ctx, pts, '#f7e5c2', '#8c6229', 1.6);
      for (let i = 0; i < 8; i++) {
        const next = (i + 1) % 8;
        const shade = i % 2 === 0 ? 'rgba(255,255,255,0.4)' : 'rgba(180,120,50,0.25)';
        this._drawPoly(ctx, [[cx, cy], pts[i], pts[next]], shade, 'rgba(140,98,41,0.45)', 1);
      }
      this._drawPoly(ctx, [[13, 13], [23, 13], [18, 23]], '#e5923c', '#8c5319', 1);
      this._addPaperGrain(ctx, 36, 36, 0.04);
    });

    const drawBird = (ctx, wingUp) => {
      const wingTipY = wingUp ? 3 : 28;
      this._drawPoly(ctx, [[18, 19], [28, wingTipY + 2], [35, 19]], '#9fd6ee', '#3c6e8c', 1.3);
      this._drawPoly(ctx, [[4, 15], [16, 19], [6, 25]], '#78c2e3', '#3c6e8c', 1.3);
      this._drawPoly(ctx, [[12, 20], [38, 16], [48, 20], [34, 26]], '#eaf8ff', '#3c6e8c', 1.5);
      this._drawPoly(ctx, [[44, 18], [53, 20], [44, 22]], '#f0b84b', '#8c5f19', 1.2);
      this._drawPoly(ctx, [[18, 20], [26, wingTipY], [36, 20]], '#ffffff', '#3c6e8c', 1.5);
      ctx.fillStyle = '#251d2e';
      ctx.beginPath();
      ctx.arc(41, 18.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
      this._addPaperGrain(ctx, 54, 38, 0.03);
    };
    this._makeCanvas(scene, 'molt_bird_0', 54, 38, (ctx) => drawBird(ctx, true));
    this._makeCanvas(scene, 'molt_bird_1', 54, 38, (ctx) => drawBird(ctx, false));

    this._makeCanvas(scene, 'molt_bridge', 128, 28, (ctx) => {
      this._drawPoly(ctx, [[2, 4], [126, 4], [120, 24], [8, 24]], '#f5dfb2', '#8c5f19', 1.8);
      for (let x = 8; x < 120; x += 16) {
        this._drawPoly(ctx, [[x, 4], [x + 8, 24], [x + 16, 4]], 'rgba(255,255,255,0.45)', '#b5843d', 1);
      }
      ctx.fillStyle = '#fff8e3';
      ctx.fillRect(4, 4, 120, 5);
      ctx.fillStyle = '#ffd166';
      for (let x = 20; x <= 108; x += 22) {
        ctx.beginPath();
        ctx.arc(x, 14, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      this._addPaperGrain(ctx, 128, 28, 0.04);
    });
  }

  static _genWorldTile(scene, worldId) {
    const specs = {
      1: { top: '#58b368', topLight: '#8be093', body: '#785239', facet: '#5e3e29', edge: '#332014', detail: 'leaf' },
      2: { top: '#4fb4e6', topLight: '#8ae2ff', body: '#273457', facet: '#1c2642', edge: '#11172b', detail: 'crystal' },
      3: { top: '#f2ca6b', topLight: '#fff0a8', body: '#c29e7a', facet: '#9e7c5b', edge: '#694f37', detail: 'gold' },
      4: { top: '#d49446', topLight: '#f5be73', body: '#4f3526', facet: '#382419', edge: '#21130c', detail: 'rivets' },
      5: { top: '#e0c6f5', topLight: '#ffffff', body: '#3b224f', facet: '#291538', edge: '#ff7be5', detail: 'prism' },
      6: { top: '#2eb8b8', topLight: '#75f2ea', body: '#142b3d', facet: '#0d1e2b', edge: '#07111a', detail: 'ink' },
      7: { top: '#4df5ff', topLight: '#d4fcff', body: '#1b142e', facet: '#100b1c', edge: '#c86bff', detail: 'glitch' },
      8: { top: '#d9a84e', topLight: '#ffe08a', body: '#2e171c', facet: '#1f0e12', edge: '#6b1824', detail: 'rune' },
      9: { top: '#c9d6ff', topLight: '#ffffff', body: '#1f2247', facet: '#141633', edge: '#ffd97d', detail: 'star' },
      10: { top: '#ffe485', topLight: '#ffffff', body: '#2c1e3d', facet: '#1c1229', edge: '#fff3b8', detail: 'celestial' }
    };
    const t = specs[worldId] || specs[1];

    this._makeCanvas(scene, `tile_world${worldId}`, 64, 64, (ctx) => {
      ctx.fillStyle = t.body;
      ctx.fillRect(0, 0, 64, 64);

      this._drawPoly(ctx, [[0, 18], [32, 34], [0, 64]], t.facet);
      this._drawPoly(ctx, [[64, 16], [32, 34], [64, 64]], t.facet);
      this._drawPoly(ctx, [[0, 64], [32, 34], [64, 64]], 'rgba(0,0,0,0.16)');

      if (t.detail === 'rivets') {
        ctx.fillStyle = '#e5a94c';
        [10, 54].forEach((rx) => [26, 52].forEach((ry) => {
          ctx.beginPath();
          ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }));
      } else if (t.detail === 'prism' || t.detail === 'celestial') {
        this._drawPoly(ctx, [[16, 26], [32, 42], [48, 26], [32, 56]], 'rgba(255,255,255,0.18)');
      } else if (t.detail === 'glitch') {
        ctx.fillStyle = '#c86bff';
        ctx.fillRect(8, 28, 18, 4);
        ctx.fillStyle = '#4df5ff';
        ctx.fillRect(34, 44, 22, 3);
      } else if (t.detail === 'rune' || t.detail === 'star') {
        ctx.strokeStyle = t.top;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(22, 28, 20, 20);
      }

      this._drawPoly(ctx, [[0, 0], [64, 0], [64, 15], [48, 21], [32, 13], [16, 20], [0, 14]], t.top, t.edge, 1.5);
      this._drawPoly(ctx, [[0, 0], [64, 0], [48, 7], [16, 8]], t.topLight);

      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, 63, 63);
      this._addPaperGrain(ctx, 64, 64, 0.04);
    });
  }

  static _genWorldSpike(scene, worldId) {
    const colors = {
      1: ['#b84646', '#7d2828', '#3d1010'],
      2: ['#7be0ff', '#3a8ab8', '#174361'],
      3: ['#f29a4b', '#a8531b', '#4d2207'],
      4: ['#d4743b', '#873d14', '#381605'],
      5: ['#ff7be5', '#a12d8c', '#450d3b'],
      6: ['#3be0d0', '#187d7d', '#083838'],
      7: ['#c86bff', '#6c1fa8', '#250740'],
      8: ['#e63946', '#8f1722', '#38050a'],
      9: ['#ffd166', '#a87c19', '#422d04'],
      10: ['#ffffff', '#c7a4ff', '#4b2e6e']
    };
    const [c, d, e] = colors[worldId] || colors[1];
    this._makeCanvas(scene, `spike_world${worldId}`, 48, 24, (ctx) => {
      for (let i = 0; i < 3; i++) {
        const x = i * 16;
        this._drawPoly(ctx, [[x, 24], [x + 8, 2], [x + 16, 24]], c, e, 1.4);
        this._drawPoly(ctx, [[x + 8, 2], [x + 16, 24], [x + 8, 24]], d);
      }
    });
  }

  static _genWorldDecorations(scene, worldId) {
    const a = `deco_world${worldId}_a`;
    const b = `deco_world${worldId}_b`;
    const c = `deco_world${worldId}_c`;

    if (worldId === 1) {

      this._makeCanvas(scene, a, 96, 140, (ctx) => {
        this._drawPoly(ctx, [[42, 76], [54, 76], [58, 140], [38, 140]], '#6e4c36', '#3d281a', 1.4);
        this._drawPoly(ctx, [[12, 92], [48, 36], [84, 92]], '#3b7349', '#22452b', 1.5);
        this._drawPoly(ctx, [[18, 66], [48, 18], [78, 66]], '#4c8f5c', '#22452b', 1.5);
        this._drawPoly(ctx, [[26, 42], [48, 4], [70, 42]], '#6db579', '#22452b', 1.5);
      });
      this._makeCanvas(scene, b, 48, 48, (ctx) => {
        ctx.fillStyle = '#efe2ca';
        ctx.fillRect(20, 24, 8, 24);
        this._drawPoly(ctx, [[4, 26], [24, 6], [44, 26]], '#ff9e64', '#8f3f1b', 1.4);
        ctx.fillStyle = '#fff3b8';
        ctx.beginPath();
        ctx.arc(18, 19, 3, 0, Math.PI * 2);
        ctx.arc(30, 21, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      this._makeCanvas(scene, c, 40, 56, (ctx) => {
        ctx.strokeStyle = '#4c8f5c';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, 56);
        ctx.lineTo(20, 22);
        ctx.stroke();
        this._drawPoly(ctx, [[20, 6], [34, 18], [20, 28], [6, 18]], '#ffd166', '#9e6b19', 1.2);
      });
    } else if (worldId === 2) {

      this._makeCanvas(scene, a, 80, 120, (ctx) => {
        this._drawPoly(ctx, [[22, 120], [40, 6], [58, 120]], 'rgba(105,220,255,0.75)', '#1b587a', 1.6);
        this._drawPoly(ctx, [[40, 6], [58, 120], [40, 120]], 'rgba(200,248,255,0.5)');
        this._drawPoly(ctx, [[6, 120], [18, 46], [30, 120]], 'rgba(130,170,255,0.7)', '#283d7a', 1.4);
      });
      this._makeCanvas(scene, b, 52, 64, (ctx) => {
        this._drawPoly(ctx, [[26, 64], [10, 28], [22, 10], [26, 40]], '#4df5ff', '#166673', 1.2);
        this._drawPoly(ctx, [[26, 64], [42, 28], [30, 10], [26, 40]], '#9e82ff', '#3a2273', 1.2);
      });
      this._makeCanvas(scene, c, 64, 72, (ctx) => {
        this._drawPoly(ctx, [[14, 0], [32, 64], [50, 0]], 'rgba(123,232,255,0.65)', '#1e5e80', 1.4);
      });
    } else if (worldId === 3) {

      this._makeCanvas(scene, a, 120, 48, (ctx) => {
        this._drawPoly(ctx, [[10, 38], [32, 16], [58, 22], [78, 8], [108, 38]], '#ffffff', '#c8d9eb', 1.4);
      });
      this._makeCanvas(scene, b, 110, 72, (ctx) => {
        this._drawPoly(ctx, [[10, 24], [100, 24], [55, 70]], '#b08b6a', '#614833', 1.5);
        this._drawPoly(ctx, [[4, 16], [106, 16], [100, 26], [10, 26]], '#7ac97a', '#356b35', 1.4);
      });
      this._makeCanvas(scene, c, 48, 88, (ctx) => {
        this._drawPoly(ctx, [[20, 24], [28, 24], [30, 88], [18, 88]], '#d9b37c', '#6e4c24', 1.4);
        this._drawPoly(ctx, [[6, 24], [24, 6], [42, 24]], '#f2b84b', '#7a4d0e', 1.5);
      });
    } else if (worldId === 4) {

      this._makeCanvas(scene, a, 96, 96, (ctx) => {
        const cx = 48, cy = 48;
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4;
          const x = cx + Math.cos(ang) * 38;
          const y = cy + Math.sin(ang) * 38;
          this._drawPoly(ctx, [[x - 7, y - 7], [x + 7, y - 7], [x + 7, y + 7], [x - 7, y + 7]], '#c98538', '#4d2b12', 1.4);
        }
        ctx.fillStyle = '#e5a94c';
        ctx.beginPath();
        ctx.arc(cx, cy, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4d2b12';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#382114';
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
      });
      this._makeCanvas(scene, b, 56, 110, (ctx) => {
        this._drawPoly(ctx, [[12, 20], [44, 20], [48, 110], [8, 110]], '#7d4c29', '#2e190c', 1.5);
        this._drawPoly(ctx, [[4, 6], [52, 6], [52, 22], [4, 22]], '#d49446', '#4d2b12', 1.5);
      });
      this._makeCanvas(scene, c, 44, 80, (ctx) => {
        this._drawPoly(ctx, [[14, 14], [30, 14], [30, 80], [14, 80]], '#b86e37', '#42220c', 1.4);
        this._drawPoly(ctx, [[8, 6], [36, 6], [36, 16], [8, 16]], '#f2b863', '#42220c', 1.4);
      });
    } else if (worldId === 5) {

      this._makeCanvas(scene, a, 72, 128, (ctx) => {
        this._drawPoly(ctx, [[10, 128], [16, 12], [56, 12], [62, 128]], '#c8a6e8', '#ff7be5', 2);
        this._drawPoly(ctx, [[18, 22], [44, 22], [22, 90]], 'rgba(255,255,255,0.65)');
      });
      this._makeCanvas(scene, b, 48, 64, (ctx) => {
        this._drawPoly(ctx, [[24, 4], [44, 32], [24, 60], [4, 32]], '#f7b8ff', '#6b1e78', 1.5);
        this._drawPoly(ctx, [[24, 4], [44, 32], [24, 32]], '#ffffff');
      });
      this._makeCanvas(scene, c, 90, 110, (ctx) => {
        this._drawPoly(ctx, [[8, 110], [22, 10], [68, 10], [82, 110], [64, 110], [56, 30], [34, 30], [26, 110]], '#a472d4', '#ff7be5', 1.6);
      });
    } else if (worldId === 6) {

      this._makeCanvas(scene, a, 64, 82, (ctx) => {
        this._drawPoly(ctx, [[6, 8], [56, 4], [52, 74], [34, 66], [14, 78]], '#d4e8e6', '#2b5e63', 1.4);
        ctx.strokeStyle = '#38757a';
        for (let y = 20; y < 58; y += 10) {
          ctx.beginPath();
          ctx.moveTo(14, y);
          ctx.lineTo(44, y);
          ctx.stroke();
        }
      });
      this._makeCanvas(scene, b, 56, 68, (ctx) => {
        this._drawPoly(ctx, [[6, 32], [28, 6], [50, 32]], '#5ff5e6', '#16666b', 1.5);
        ctx.strokeStyle = '#5ff5e6';
        ctx.lineWidth = 2;
        [16, 28, 40].forEach((tx) => {
          ctx.beginPath();
          ctx.moveTo(tx, 32);
          ctx.lineTo(tx - 4, 62);
          ctx.stroke();
        });
      });
      this._makeCanvas(scene, c, 54, 120, (ctx) => {
        this._drawPoly(ctx, [[12, 24], [42, 12], [46, 120], [8, 120]], '#1b3e52', '#0b1d29', 1.5);
      });
    } else if (worldId === 7) {

      this._makeCanvas(scene, a, 70, 120, (ctx) => {
        this._drawPoly(ctx, [[35, 6], [62, 48], [48, 114], [12, 82]], '#261447', '#4df5ff', 1.8);
        this._drawPoly(ctx, [[35, 6], [62, 48], [32, 60]], '#c86bff');
      });
      this._makeCanvas(scene, b, 64, 96, (ctx) => {
        this._drawPoly(ctx, [[32, 4], [56, 48], [32, 92], [8, 48]], '#10061f', '#4df5ff', 2.2);
        this._drawPoly(ctx, [[32, 18], [44, 48], [32, 78], [20, 48]], '#c86bff');
      });
      this._makeCanvas(scene, c, 56, 56, (ctx) => {
        this._drawPoly(ctx, [[8, 14], [32, 4], [24, 34]], '#4df5ff', '#000', 1);
        this._drawPoly(ctx, [[28, 28], [52, 20], [40, 52]], '#c86bff', '#000', 1);
      });
    } else if (worldId === 8) {

      this._makeCanvas(scene, a, 88, 140, (ctx) => {
        this._drawPoly(ctx, [[18, 140], [32, 36], [56, 36], [70, 140]], '#3b151c', '#d9a84e', 1.8);
        this._drawPoly(ctx, [[24, 36], [44, 6], [64, 36], [44, 52]], '#d9a84e', '#4d151e', 1.6);
      });
      this._makeCanvas(scene, b, 48, 110, (ctx) => {
        this._drawPoly(ctx, [[8, 6], [40, 6], [40, 88], [24, 108], [8, 88]], '#8f1722', '#d9a84e', 1.6);
      });
      this._makeCanvas(scene, c, 56, 76, (ctx) => {
        this._drawPoly(ctx, [[8, 76], [14, 10], [42, 10], [48, 76]], '#2e171c', '#d9a84e', 1.5);
        this._drawPoly(ctx, [[28, 24], [38, 42], [28, 60], [18, 42]], '#ffc766');
      });
    } else if (worldId === 9) {

      this._makeCanvas(scene, a, 68, 52, (ctx) => {
        this._drawPoly(ctx, [[4, 12], [34, 4], [64, 12], [60, 46], [34, 38], [8, 46]], '#e6ecff', '#556099', 1.5);
      });
      this._makeCanvas(scene, b, 96, 96, (ctx) => {
        ctx.strokeStyle = '#ffdf80';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(48, 48, 36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9eb4ff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(48, 48, 26, 0, Math.PI * 2);
        ctx.stroke();
      });
      this._makeCanvas(scene, c, 56, 96, (ctx) => {
        this._drawPoly(ctx, [[28, 6], [46, 96], [10, 96]], '#232861', '#c9d6ff', 1.4);
      });
    } else {

      this._makeCanvas(scene, a, 84, 148, (ctx) => {
        this._drawPoly(ctx, [[42, 4], [70, 148], [14, 148]], '#fff3c4', '#9c6c19', 1.8);
        this._drawPoly(ctx, [[42, 4], [70, 148], [42, 148]], '#e6b84c');
      });
      this._makeCanvas(scene, b, 80, 80, (ctx) => {
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4;
          const x = 40 + Math.cos(ang) * 34;
          const y = 40 + Math.sin(ang) * 34;
          this._drawPoly(ctx, [[40, 40], [x - 5, y - 5], [x + 5, y + 5]], i % 2 === 0 ? '#ffffff' : '#ffe485');
        }
      });
      this._makeCanvas(scene, c, 96, 120, (ctx) => {
        this._drawPoly(ctx, [[8, 120], [28, 10], [68, 10], [88, 120], [68, 120], [56, 36], [40, 36], [28, 120]], '#ffffff', '#e6b84c', 2);
      });
    }
  }

  static _genInteractives(scene) {
    this._makeCanvas(scene, 'crate', 48, 48, (ctx) => {
      this._drawPoly(ctx, [[2, 2], [46, 2], [46, 46], [2, 46]], '#d9b37c', '#6e4c24', 2);
      this._drawPoly(ctx, [[2, 2], [46, 2], [24, 24]], '#ebd0a2');
      this._drawPoly(ctx, [[2, 46], [46, 46], [24, 24]], '#c2975b');
      ctx.strokeStyle = '#7d572a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(4, 4);
      ctx.lineTo(44, 44);
      ctx.moveTo(44, 4);
      ctx.lineTo(4, 44);
      ctx.stroke();
      ctx.strokeRect(7, 7, 34, 34);
      this._addPaperGrain(ctx, 48, 48, 0.04);
    });

    this._makeCanvas(scene, 'fragile_wall', 40, 96, (ctx) => {
      this._drawPoly(ctx, [[2, 0], [38, 0], [38, 96], [2, 96]], '#e6d3b3', '#7a5a3a', 2);
      ctx.strokeStyle = '#8c4c32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, 0);
      ctx.lineTo(12, 24);
      ctx.lineTo(28, 48);
      ctx.lineTo(10, 72);
      ctx.lineTo(22, 96);
      ctx.moveTo(12, 24);
      ctx.lineTo(36, 30);
      ctx.moveTo(28, 48);
      ctx.lineTo(4, 54);
      ctx.stroke();
      this._addPaperGrain(ctx, 40, 96, 0.05);
    });

    this._makeCanvas(scene, 'switch_up', 52, 18, (ctx) => {
      this._drawPoly(ctx, [[4, 18], [10, 4], [42, 4], [48, 18]], '#f0b84b', '#7d4f16', 1.8);
      ctx.fillStyle = '#fff3b8';
      ctx.fillRect(14, 6, 24, 4);
    });
    this._makeCanvas(scene, 'switch_down', 52, 18, (ctx) => {
      this._drawPoly(ctx, [[2, 18], [6, 12], [46, 12], [50, 18]], '#68d391', '#266941', 1.8);
    });

    this._makeCanvas(scene, 'gate_closed', 32, 112, (ctx) => {
      this._drawPoly(ctx, [[2, 0], [30, 0], [30, 112], [2, 112]], '#584469', '#2b1e36', 2);
      for (let y = 14; y < 105; y += 22) {
        this._drawPoly(ctx, [[16, y - 6], [24, y], [16, y + 6], [8, y]], '#ffd166', '#9c6c19', 1);
      }
      this._addPaperGrain(ctx, 32, 112, 0.04);
    });

    this._makeCanvas(scene, 'shard', 32, 32, (ctx) => {
      const g = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
      g.addColorStop(0, 'rgba(255,245,180,0.85)');
      g.addColorStop(1, 'rgba(255,210,90,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 32, 32);
      this._drawPoly(ctx, [[16, 3], [26, 16], [16, 29], [6, 16]], '#ffe680', '#b87714', 1.5);
      this._drawPoly(ctx, [[16, 3], [26, 16], [16, 16]], '#ffffff');
      this._drawPoly(ctx, [[16, 16], [26, 16], [16, 29]], '#f2b841');
    });

    const drawLantern = (ctx, lit) => {
      ctx.fillStyle = '#5c4332';
      ctx.fillRect(15, 22, 6, 42);
      this._drawPoly(ctx, [[8, 22], [18, 4], [28, 22], [18, 32]], lit ? '#ffe885' : '#b8aa99', '#4a3425', 1.6);
      if (lit) {
        const g = ctx.createRadialGradient(18, 18, 2, 18, 18, 18);
        g.addColorStop(0, 'rgba(255,240,150,0.8)');
        g.addColorStop(1, 'rgba(255,200,70,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 36, 36);
      }
    };
    this._makeCanvas(scene, 'checkpoint_off', 36, 64, (ctx) => drawLantern(ctx, false));
    this._makeCanvas(scene, 'checkpoint_on', 36, 64, (ctx) => drawLantern(ctx, true));

    this._makeCanvas(scene, 'portal', 76, 96, (ctx) => {
      const g = ctx.createRadialGradient(38, 54, 6, 38, 54, 34);
      g.addColorStop(0, 'rgba(255,250,210,0.95)');
      g.addColorStop(0.6, 'rgba(255,205,95,0.55)');
      g.addColorStop(1, 'rgba(255,205,95,0)');
      ctx.fillStyle = g;
      ctx.fillRect(6, 20, 64, 72);
      this._drawPoly(ctx, [[14, 24], [24, 24], [22, 96], [12, 96]], '#d9534f', '#6b1d1b', 1.6);
      this._drawPoly(ctx, [[52, 24], [62, 24], [64, 96], [54, 96]], '#d9534f', '#6b1d1b', 1.6);
      this._drawPoly(ctx, [[2, 14], [38, 4], [74, 14], [68, 26], [8, 26]], '#f2b841', '#7d4d11', 1.8);
      this._drawPoly(ctx, [[10, 34], [66, 34], [66, 42], [10, 42]], '#d9534f', '#6b1d1b', 1.4);
    });

    this._makeCanvas(scene, 'moving_plat', 112, 24, (ctx) => {
      this._drawPoly(ctx, [[4, 2], [108, 2], [100, 22], [12, 22]], '#e5d4b7', '#5c4938', 1.6);
      this._drawPoly(ctx, [[4, 2], [108, 2], [96, 9], [16, 9]], '#fff8eb');
      ctx.fillStyle = '#6fd4ff';
      ctx.fillRect(28, 13, 56, 4);
      this._addPaperGrain(ctx, 112, 24, 0.04);
    });

    this._makeCanvas(scene, 'falling_plat', 96, 22, (ctx) => {
      this._drawPoly(ctx, [[2, 2], [94, 2], [88, 20], [8, 20]], '#f4d9c6', '#8a4f3d', 1.5);
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#9c5640';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(8, 11);
      ctx.lineTo(88, 11);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }

  static _genBoss(scene) {
    this._makeCanvas(scene, 'boss_king', 96, 96, (ctx) => {
      this._drawPoly(ctx, [[12, 86], [48, 16], [84, 86], [48, 74]], '#34224a', '#160d21', 2);
      this._drawPoly(ctx, [[24, 30], [32, 8], [42, 22], [48, 4], [54, 22], [64, 8], [72, 30]], '#f2b84b', '#7a4d0e', 1.8);
      this._drawPoly(ctx, [[28, 32], [68, 32], [48, 66]], '#f4ead5', '#523b61', 1.8);
      ctx.fillStyle = '#ff4d6d';
      ctx.beginPath();
      ctx.moveTo(35, 42);
      ctx.lineTo(44, 45);
      ctx.lineTo(37, 48);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(61, 42);
      ctx.lineTo(52, 45);
      ctx.lineTo(59, 48);
      ctx.closePath();
      ctx.fill();
    });

    this._makeCanvas(scene, 'boss_orb', 28, 28, (ctx) => {
      this._drawPoly(ctx, [[14, 2], [26, 14], [14, 26], [2, 14]], '#ff4d6d', '#590d22', 1.5);
      this._drawPoly(ctx, [[14, 6], [22, 14], [14, 22], [6, 14]], '#ffe066');
    });
  }
}
