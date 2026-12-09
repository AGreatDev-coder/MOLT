export const WORLD_10_LEVELS = [
  {
    id: '10-1',
    worldId: 10,
    width: 2900,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2740, y: 460 },
    tutorialHint: 'Welcome to The Final Fold! Radiant light guides your final journey.',
    platforms: [
      { x: 0, y: 636, w: 540, h: 84 },
      { x: 900, y: 560, w: 460, h: 160 },
      { x: 1740, y: 540, w: 1160, h: 180 }
    ],
    winds: [{ x: 620, y: 200, w: 140, h: 460 }],
    fallingPlatforms: [{ x: 1480, y: 550 }],
    fragileWalls: [{ x: 2240, y: 444, h: 96 }],
    checkpoints: [{ x: 960, y: 496 }, { x: 1820, y: 476 }],
    shards: [
      { x: 690, y: 270 },
      { x: 1520, y: 470 },
      { x: 2440, y: 480 }
    ],
    decos: [
      { key: 'deco_world10_a', x: 240, y: 562 },
      { key: 'deco_world10_c', x: 2020, y: 480 }
    ]
  },
  {
    id: '10-2',
    worldId: 10,
    width: 3150,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2990, y: 460 },
    tutorialHint: 'Cathedral of Light: Combine every form in one seamless trial!',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 280, y: 430, w: 180, h: 164 },
      { x: 800, y: 636, w: 540, h: 84 },
      { x: 1680, y: 560, w: 480, h: 160 },
      { x: 2460, y: 540, w: 690, h: 180 }
    ],
    rollingStones: [{ x: 520, y: 590, vx: 185 }],
    switches: [{ id: 'g1', x: 1080, y: 618 }],
    gates: [{ id: 'g1', x: 2740, y: 428, h: 112 }],
    winds: [{ x: 1420, y: 200, w: 140, h: 460 }],
    movingPlatforms: [{ x: 2220, y: 550, dx: 150, dy: -20, duration: 1900 }],
    fragileWalls: [{ x: 1960, y: 464, h: 96 }],
    checkpoints: [{ x: 860, y: 572 }, { x: 1740, y: 496 }],
    shards: [
      { x: 370, y: 606 },
      { x: 740, y: 520 },
      { x: 1490, y: 270 },
      { x: 2300, y: 450 }
    ],
    decos: [
      { key: 'deco_world10_b', x: 1180, y: 260 },
      { key: 'deco_world10_a', x: 2560, y: 466 }
    ]
  },
  {
    id: '10-3',
    worldId: 10,
    width: 1920,
    height: 720,
    spawn: { x: 120, y: 560 },
    exit: { x: 1760, y: 540 },
    tutorialHint: 'GRAND FINALE: Activate all 3 Celestial Seals to complete The Final Fold!',
    platforms: [
      { x: 0, y: 636, w: 1920, h: 84 },
      { x: 280, y: 470, w: 240, h: 32 },
      { x: 840, y: 360, w: 240, h: 32 },
      { x: 1400, y: 470, w: 240, h: 32 }
    ],
    winds: [
      { x: 600, y: 180, w: 130, h: 440 },
      { x: 1180, y: 180, w: 130, h: 440 }
    ],
    switches: [
      { id: 'boss_seal', x: 400, y: 452 },
      { id: 'boss_seal', x: 960, y: 342 },
      { id: 'boss_seal', x: 1520, y: 452 }
    ],
    gates: [{ id: 'boss_gate', x: 1650, y: 524, h: 112 }],
    boss: { x: 960, y: 230 },
    checkpoints: [{ x: 180, y: 572 }],
    shards: [
      { x: 400, y: 400 },
      { x: 665, y: 230 },
      { x: 960, y: 290 },
      { x: 1245, y: 230 },
      { x: 1520, y: 400 }
    ],
    decos: [
      { key: 'deco_world10_c', x: 960, y: 576 },
      { key: 'deco_world10_b', x: 480, y: 160 },
      { key: 'deco_world10_b', x: 1440, y: 160 }
    ]
  }
];
