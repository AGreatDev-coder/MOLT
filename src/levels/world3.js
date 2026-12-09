export const WORLD_3_LEVELS = [

  {
    id: '3-1',
    worldId: 3,
    width: 2600,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2440, y: 540 },
    tutorialHint: 'Stand at a gap and press SHIFT (or 4) to become a Paper Bridge so rolling stones can cross!',
    platforms: [
      { x: 0, y: 636, w: 720, h: 84 },
      { x: 830, y: 636, w: 620, h: 84 },
      { x: 1620, y: 636, w: 980, h: 84 },
      { x: 1840, y: 490, w: 180, h: 32 }
    ],
    rollingStones: [{ x: 500, y: 590, vx: 170 }],
    switches: [{ id: 'g1', x: 1040, y: 618 }],
    gates: [{ id: 'g1', x: 1260, y: 524, h: 112 }],
    winds: [{ x: 1470, y: 260, w: 120, h: 420 }],
    checkpoints: [{ x: 870, y: 572 }],
    shards: [
      { x: 775, y: 520 },
      { x: 1530, y: 330 },
      { x: 1930, y: 440 }
    ],
    decos: [{ key: 'deco_world3_a', x: 400, y: 180 }]
  },

  {
    id: '3-2',
    worldId: 3,
    width: 2850,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2680, y: 480 },
    tutorialHint: 'Perforated paper platforms fold away after you step on them — keep moving!',
    platforms: [
      { x: 0, y: 636, w: 460, h: 84 },
      { x: 980, y: 600, w: 440, h: 120 },
      { x: 1920, y: 576, w: 930, h: 144 },
      { x: 2040, y: 576, w: 0, h: 0 }
    ].filter((p) => p.w > 0),
    fallingPlatforms: [
      { x: 540, y: 610 },
      { x: 740, y: 590 },
      { x: 1500, y: 580 },
      { x: 1700, y: 570 }
    ],
    rollingStones: [{ x: 2100, y: 530, vx: 180 }],
    switches: [{ id: 'g1', x: 2450, y: 558 }],
    gates: [{ id: 'g1', x: 2560, y: 464, h: 112 }],
    checkpoints: [{ x: 1040, y: 536 }, { x: 1960, y: 512 }],
    shards: [
      { x: 640, y: 530 },
      { x: 1200, y: 530 },
      { x: 1600, y: 500 },
      { x: 2300, y: 450 }
    ],
    decos: [{ key: 'deco_world3_a', x: 900, y: 140 }]
  },

  {
    id: '3-3',
    worldId: 3,
    width: 3100,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2940, y: 500 },
    tutorialHint: 'Use all four paper forms in harmony: Creature, Ball, Bird, and Bridge.',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 260, y: 430, w: 180, h: 164 },
      { x: 1020, y: 600, w: 540, h: 120 },
      { x: 1680, y: 600, w: 460, h: 120 },
      { x: 2440, y: 596, w: 660, h: 124 }
    ],
    winds: [
      { x: 760, y: 240, w: 150, h: 440 },
      { x: 2200, y: 220, w: 150, h: 440 }
    ],
    fragileWalls: [{ x: 1280, y: 504, h: 96 }],
    rollingStones: [{ x: 1400, y: 550, vx: 175 }],
    switches: [{ id: 'g1', x: 1880, y: 582 }],
    gates: [{ id: 'g1', x: 2740, y: 484, h: 112 }],
    checkpoints: [{ x: 1080, y: 536 }, { x: 2500, y: 532 }],
    shards: [
      { x: 350, y: 606 },
      { x: 835, y: 310 },
      { x: 1620, y: 490 },
      { x: 2275, y: 280 }
    ],
    decos: [{ key: 'deco_world3_a', x: 1500, y: 130 }]
  },

  {
    id: '3-4',
    worldId: 3,
    width: 3100,
    height: 760,
    spawn: { x: 90, y: 610 },
    exit: { x: 2940, y: 310 },
    tutorialHint: 'The final temple awaits! Navigate crumbling tiles and golden updrafts.',
    platforms: [
      { x: 0, y: 676, w: 460, h: 84 },
      { x: 740, y: 600, w: 340, h: 160 },
      { x: 1460, y: 520, w: 360, h: 240 },
      { x: 2180, y: 440, w: 340, h: 320 },
      { x: 2720, y: 406, w: 380, h: 354 }
    ],
    fallingPlatforms: [
      { x: 530, y: 630 },
      { x: 1200, y: 560 },
      { x: 1940, y: 480 }
    ],
    movingPlatforms: [{ x: 2550, y: 420, dx: 90, dy: -20, duration: 2000 }],
    winds: [
      { x: 1090, y: 220, w: 100, h: 460 },
      { x: 1830, y: 180, w: 100, h: 460 }
    ],
    spikes: [
      { x: 860, y: 576, count: 2 },
      { x: 1600, y: 496, count: 2 }
    ],
    checkpoints: [{ x: 780, y: 536 }, { x: 1500, y: 456 }, { x: 2240, y: 376 }],
    shards: [
      { x: 580, y: 540 },
      { x: 1140, y: 290 },
      { x: 1880, y: 240 },
      { x: 2600, y: 320 }
    ],
    decos: [{ key: 'deco_world3_a', x: 600, y: 160 }]
  },

  {
    id: '3-5',
    worldId: 3,
    width: 1920,
    height: 720,
    spawn: { x: 120, y: 560 },
    exit: { x: 1760, y: 540 },
    tutorialHint: 'FINAL BOSS: Activate the 3 Temple Seals (Switches) to banish the Unfolded King!',
    platforms: [
      { x: 0, y: 636, w: 1920, h: 84 },
      { x: 300, y: 480, w: 220, h: 32 },
      { x: 840, y: 380, w: 240, h: 32 },
      { x: 1380, y: 480, w: 220, h: 32 }
    ],
    winds: [
      { x: 620, y: 200, w: 120, h: 420 },
      { x: 1180, y: 200, w: 120, h: 420 }
    ],
    switches: [
      { id: 'boss_seal', x: 410, y: 462 },
      { id: 'boss_seal', x: 960, y: 362 },
      { id: 'boss_seal', x: 1490, y: 462 }
    ],
    gates: [{ id: 'boss_gate', x: 1650, y: 524, h: 112 }],
    boss: { x: 960, y: 250 },
    checkpoints: [{ x: 180, y: 572 }],
    shards: [
      { x: 410, y: 410 },
      { x: 680, y: 250 },
      { x: 960, y: 310 },
      { x: 1240, y: 250 },
      { x: 1490, y: 410 }
    ],
    decos: [{ key: 'deco_world3_a', x: 480, y: 120 }]
  }
];
