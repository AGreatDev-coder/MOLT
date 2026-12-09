export const WORLD_6_LEVELS = [
  {
    id: '6-1',
    worldId: 6,
    width: 2700,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2540, y: 480 },
    tutorialHint: 'Welcome to The Abyss of Lost Pages! Ride deep ocean currents as Paper Bird.',
    platforms: [
      { x: 0, y: 636, w: 520, h: 84 },
      { x: 820, y: 580, w: 420, h: 140 },
      { x: 1580, y: 560, w: 420, h: 160 },
      { x: 2240, y: 560, w: 460, h: 160 }
    ],
    winds: [
      { x: 600, y: 220, w: 140, h: 460 },
      { x: 1340, y: 200, w: 140, h: 460 }
    ],
    spikes: [{ x: 980, y: 556, count: 2 }],
    checkpoints: [{ x: 860, y: 516 }, { x: 1640, y: 496 }],
    shards: [
      { x: 670, y: 300 },
      { x: 1410, y: 270 },
      { x: 2100, y: 470 }
    ],
    decos: [
      { key: 'deco_world6_c', x: 220, y: 576 },
      { key: 'deco_world6_b', x: 1120, y: 380 }
    ]
  },
  {
    id: '6-2',
    worldId: 6,
    width: 2850,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2680, y: 500 },
    tutorialHint: 'Bridge the Inkwell Trench so the sunken stone can open the archive gate.',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 800, y: 636, w: 620, h: 84 },
      { x: 1740, y: 580, w: 1110, h: 140 }
    ],
    rollingStones: [{ x: 480, y: 590, vx: 170 }],
    switches: [{ id: 'g1', x: 1120, y: 618 }],
    gates: [{ id: 'g1', x: 2440, y: 468, h: 112 }],
    movingPlatforms: [{ x: 1480, y: 600, dx: 160, dy: -20, duration: 2200 }],
    fragileWalls: [{ x: 2100, y: 484, h: 96 }],
    checkpoints: [{ x: 860, y: 572 }, { x: 1800, y: 516 }],
    shards: [
      { x: 740, y: 520 },
      { x: 1560, y: 480 },
      { x: 2260, y: 520 }
    ],
    decos: [
      { key: 'deco_world6_a', x: 300, y: 460 },
      { key: 'deco_world6_c', x: 1920, y: 520 }
    ]
  },
  {
    id: '6-3',
    worldId: 6,
    width: 3000,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2840, y: 440 },
    tutorialHint: 'Navigate sunken ruins, narrow page tunnels, and crumbling stones.',
    platforms: [
      { x: 0, y: 636, w: 720, h: 84 },
      { x: 320, y: 430, w: 200, h: 164 },
      { x: 1020, y: 580, w: 480, h: 140 },
      { x: 1860, y: 520, w: 1140, h: 200 }
    ],
    fallingPlatforms: [
      { x: 820, y: 600 },
      { x: 1600, y: 550 }
    ],
    crates: [{ x: 2060, y: 460 }],
    switches: [{ id: 'g1', x: 2360, y: 502 }],
    gates: [{ id: 'g1', x: 2620, y: 408, h: 112 }],
    checkpoints: [{ x: 1080, y: 516 }, { x: 1920, y: 456 }],
    shards: [
      { x: 420, y: 606 },
      { x: 860, y: 520 },
      { x: 1640, y: 470 },
      { x: 2480, y: 460 }
    ],
    decos: [
      { key: 'deco_world6_b', x: 1320, y: 360 },
      { key: 'deco_world6_c', x: 2740, y: 460 }
    ]
  }
];
