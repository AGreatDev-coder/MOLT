export const WORLD_5_LEVELS = [
  {
    id: '5-1',
    worldId: 5,
    width: 2700,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2540, y: 500 },
    tutorialHint: 'Welcome to The Mirror Maze! Glide between reflected prism platforms.',
    platforms: [
      { x: 0, y: 636, w: 520, h: 84 },
      { x: 820, y: 560, w: 360, h: 48 },
      { x: 1380, y: 480, w: 380, h: 48 },
      { x: 2040, y: 580, w: 660, h: 140 }
    ],
    winds: [
      { x: 600, y: 240, w: 130, h: 440 },
      { x: 1820, y: 220, w: 130, h: 440 }
    ],
    checkpoints: [{ x: 880, y: 496 }, { x: 2100, y: 516 }],
    shards: [
      { x: 665, y: 310 },
      { x: 1570, y: 420 },
      { x: 1885, y: 280 }
    ],
    decos: [
      { key: 'deco_world5_a', x: 220, y: 572 },
      { key: 'deco_world5_c', x: 2300, y: 525 }
    ]
  },
  {
    id: '5-2',
    worldId: 5,
    width: 2850,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2690, y: 500 },
    tutorialHint: 'Shatter prism barriers as Paper Ball and weigh down mirror seals.',
    platforms: [
      { x: 0, y: 636, w: 720, h: 84 },
      { x: 320, y: 430, w: 180, h: 164 },
      { x: 960, y: 600, w: 560, h: 120 },
      { x: 1760, y: 580, w: 1090, h: 140 }
    ],
    fragileWalls: [
      { x: 620, y: 540, h: 96 },
      { x: 2140, y: 484, h: 96 }
    ],
    movingPlatforms: [{ x: 1560, y: 590, dx: 120, dy: 0, duration: 2000 }],
    crates: [{ x: 1120, y: 540 }],
    switches: [{ id: 'g1', x: 1380, y: 582 }],
    gates: [{ id: 'g1', x: 2440, y: 468, h: 112 }],
    checkpoints: [{ x: 1020, y: 536 }, { x: 1840, y: 516 }],
    shards: [
      { x: 410, y: 606 },
      { x: 1620, y: 500 },
      { x: 2300, y: 520 }
    ],
    decos: [
      { key: 'deco_world5_a', x: 1060, y: 536 },
      { key: 'deco_world5_b', x: 2000, y: 450 }
    ]
  },
  {
    id: '5-3',
    worldId: 5,
    width: 3000,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2840, y: 480 },
    tutorialHint: 'Use Paper Bridge to guide the silver orb across the mirrored chasm!',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 800, y: 636, w: 520, h: 84 },
      { x: 1620, y: 560, w: 460, h: 160 },
      { x: 2340, y: 560, w: 660, h: 160 }
    ],
    rollingStones: [{ x: 480, y: 590, vx: 175 }],
    switches: [{ id: 'g1', x: 1060, y: 618 }],
    gates: [{ id: 'g1', x: 1220, y: 524, h: 112 }],
    winds: [{ x: 1420, y: 220, w: 120, h: 440 }],
    fallingPlatforms: [{ x: 2160, y: 560 }],
    spikes: [{ x: 1800, y: 536, count: 2 }],
    checkpoints: [{ x: 850, y: 572 }, { x: 1680, y: 496 }],
    shards: [
      { x: 740, y: 520 },
      { x: 1480, y: 290 },
      { x: 2200, y: 480 },
      { x: 2640, y: 500 }
    ],
    decos: [
      { key: 'deco_world5_c', x: 240, y: 580 },
      { key: 'deco_world5_a', x: 2560, y: 496 }
    ]
  }
];
