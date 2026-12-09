export const WORLD_4_LEVELS = [
  {
    id: '4-1',
    worldId: 4,
    width: 2700,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2540, y: 500 },
    tutorialHint: 'Welcome to The Clockwork Origami! Time your jumps across mechanical bridges.',
    platforms: [
      { x: 0, y: 636, w: 540, h: 84 },
      { x: 920, y: 600, w: 480, h: 120 },
      { x: 1760, y: 580, w: 940, h: 140 }
    ],
    movingPlatforms: [
      { x: 600, y: 600, dx: 200, dy: -20, duration: 2200 },
      { x: 1460, y: 580, dx: 200, dy: 0, duration: 2000 }
    ],
    fragileWalls: [{ x: 2140, y: 484, h: 96 }],
    checkpoints: [{ x: 980, y: 536 }, { x: 1840, y: 516 }],
    shards: [
      { x: 700, y: 500 },
      { x: 1560, y: 480 },
      { x: 2340, y: 520 }
    ],
    decos: [
      { key: 'deco_world4_a', x: 240, y: 560 },
      { key: 'deco_world4_b', x: 1180, y: 545 },
      { key: 'deco_world4_c', x: 2380, y: 540 }
    ]
  },
  {
    id: '4-2',
    worldId: 4,
    width: 2850,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2680, y: 460 },
    tutorialHint: 'Ride steam updrafts as Paper Bird and guide brass spheres with Paper Bridge.',
    platforms: [
      { x: 0, y: 636, w: 480, h: 84 },
      { x: 860, y: 560, w: 540, h: 160 },
      { x: 1520, y: 560, w: 520, h: 160 },
      { x: 2280, y: 540, w: 570, h: 180 }
    ],
    winds: [
      { x: 580, y: 220, w: 140, h: 440 },
      { x: 2080, y: 220, w: 130, h: 440 }
    ],
    rollingStones: [{ x: 1220, y: 510, vx: 175 }],
    switches: [{ id: 'g1', x: 1760, y: 542 }],
    gates: [{ id: 'g1', x: 2460, y: 428, h: 112 }],
    checkpoints: [{ x: 920, y: 496 }, { x: 2320, y: 476 }],
    shards: [
      { x: 650, y: 280 },
      { x: 1460, y: 450 },
      { x: 2145, y: 280 }
    ],
    decos: [
      { key: 'deco_world4_a', x: 1020, y: 500 },
      { key: 'deco_world4_c', x: 1860, y: 520 }
    ]
  },
  {
    id: '4-3',
    worldId: 4,
    width: 3000,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2840, y: 440 },
    tutorialHint: 'Master The Grand Escapement: Ball tunnels, moving gears, and steam vents!',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 260, y: 430, w: 180, h: 164 },
      { x: 1040, y: 580, w: 480, h: 140 },
      { x: 1880, y: 520, w: 1120, h: 200 }
    ],
    movingPlatforms: [{ x: 760, y: 600, dx: 180, dy: -20, duration: 2100 }],
    fallingPlatforms: [{ x: 1620, y: 550 }],
    crates: [{ x: 2060, y: 460 }],
    switches: [{ id: 'g1', x: 2360, y: 502 }],
    gates: [{ id: 'g1', x: 2620, y: 408, h: 112 }],
    spikes: [{ x: 1220, y: 556, count: 2 }],
    checkpoints: [{ x: 1080, y: 516 }, { x: 1940, y: 456 }],
    shards: [
      { x: 350, y: 606 },
      { x: 850, y: 490 },
      { x: 1670, y: 470 },
      { x: 2500, y: 460 }
    ],
    decos: [
      { key: 'deco_world4_a', x: 160, y: 560 },
      { key: 'deco_world4_b', x: 2480, y: 465 }
    ]
  }
];
