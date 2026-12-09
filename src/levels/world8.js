export const WORLD_8_LEVELS = [
  {
    id: '8-1',
    worldId: 8,
    width: 2800,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2640, y: 500 },
    tutorialHint: 'Welcome to The Temple of Infinite Folds! Awaken ancient mechanisms beneath the crimson gate.',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 920, y: 580, w: 640, h: 140 },
      { x: 1840, y: 580, w: 960, h: 140 }
    ],
    crates: [{ x: 1120, y: 520 }],
    switches: [{ id: 'g1', x: 1400, y: 562 }],
    gates: [{ id: 'g1', x: 2440, y: 468, h: 112 }],
    movingPlatforms: [{ x: 740, y: 600, dx: 120, dy: -20, duration: 2000 }],
    fragileWalls: [{ x: 2140, y: 484, h: 96 }],
    spikes: [{ x: 1620, y: 696, count: 2 }],
    checkpoints: [{ x: 960, y: 516 }, { x: 1900, y: 516 }],
    shards: [
      { x: 800, y: 500 },
      { x: 1260, y: 470 },
      { x: 2280, y: 520 }
    ],
    decos: [
      { key: 'deco_world8_a', x: 240, y: 566 },
      { key: 'deco_world8_b', x: 1980, y: 525 }
    ]
  },
  {
    id: '8-2',
    worldId: 8,
    width: 2950,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2780, y: 440 },
    tutorialHint: 'Use Paper Bridge for the temple orb, then soar through ash-filled updrafts.',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 800, y: 636, w: 560, h: 84 },
      { x: 1680, y: 520, w: 520, h: 200 },
      { x: 2440, y: 520, w: 510, h: 200 }
    ],
    rollingStones: [{ x: 480, y: 590, vx: 180 }],
    switches: [{ id: 'g1', x: 1100, y: 618 }],
    gates: [{ id: 'g1', x: 2600, y: 408, h: 112 }],
    winds: [{ x: 1440, y: 200, w: 140, h: 460 }],
    fallingPlatforms: [{ x: 2260, y: 520 }],
    checkpoints: [{ x: 860, y: 572 }, { x: 1740, y: 456 }],
    shards: [
      { x: 740, y: 520 },
      { x: 1510, y: 270 },
      { x: 2300, y: 440 }
    ],
    decos: [
      { key: 'deco_world8_a', x: 1920, y: 450 },
      { key: 'deco_world8_c', x: 2500, y: 480 }
    ]
  },
  {
    id: '8-3',
    worldId: 8,
    width: 3100,
    height: 760,
    spawn: { x: 90, y: 610 },
    exit: { x: 2940, y: 310 },
    tutorialHint: 'Ascend the Altar of Ashes using every paper transformation!',
    platforms: [
      { x: 0, y: 676, w: 560, h: 84 },
      { x: 240, y: 470, w: 180, h: 164 },
      { x: 820, y: 600, w: 460, h: 160 },
      { x: 1560, y: 500, w: 480, h: 260 },
      { x: 2320, y: 400, w: 780, h: 360 }
    ],
    winds: [
      { x: 600, y: 240, w: 130, h: 460 },
      { x: 1340, y: 200, w: 130, h: 480 },
      { x: 2100, y: 160, w: 130, h: 480 }
    ],
    fragileWalls: [{ x: 2540, y: 304, h: 96 }],
    spikes: [{ x: 1020, y: 576, count: 2 }],
    checkpoints: [{ x: 880, y: 536 }, { x: 2380, y: 336 }],
    shards: [
      { x: 330, y: 646 },
      { x: 665, y: 310 },
      { x: 1405, y: 260 },
      { x: 2165, y: 220 }
    ],
    decos: [
      { key: 'deco_world8_a', x: 1760, y: 430 },
      { key: 'deco_world8_b', x: 2740, y: 345 }
    ]
  }
];
