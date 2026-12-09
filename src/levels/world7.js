export const WORLD_7_LEVELS = [
  {
    id: '7-1',
    worldId: 7,
    width: 2750,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2580, y: 460 },
    tutorialHint: 'Welcome to The Fractured Reality! Time your jumps across shifting void slabs.',
    platforms: [
      { x: 0, y: 636, w: 480, h: 84 },
      { x: 960, y: 560, w: 420, h: 160 },
      { x: 1840, y: 540, w: 910, h: 180 }
    ],
    movingPlatforms: [
      { x: 560, y: 600, dx: 260, dy: -40, duration: 2000 },
      { x: 1460, y: 550, dx: 260, dy: -20, duration: 1900 }
    ],
    fragileWalls: [{ x: 2180, y: 444, h: 96 }],
    checkpoints: [{ x: 1020, y: 496 }, { x: 1900, y: 476 }],
    shards: [
      { x: 700, y: 470 },
      { x: 1600, y: 440 },
      { x: 2380, y: 480 }
    ],
    decos: [
      { key: 'deco_world7_a', x: 220, y: 576 },
      { key: 'deco_world7_b', x: 1220, y: 490 }
    ]
  },
  {
    id: '7-2',
    worldId: 7,
    width: 2900,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2740, y: 400 },
    tutorialHint: 'Ride dimensional rifts as Paper Bird and avoid reality spikes.',
    platforms: [
      { x: 0, y: 636, w: 460, h: 84 },
      { x: 800, y: 520, w: 380, h: 48 },
      { x: 1520, y: 600, w: 440, h: 120 },
      { x: 2280, y: 480, w: 620, h: 240 }
    ],
    winds: [
      { x: 540, y: 200, w: 140, h: 460 },
      { x: 2020, y: 180, w: 140, h: 480 }
    ],
    fallingPlatforms: [{ x: 1300, y: 560 }],
    spikes: [{ x: 1680, y: 576, count: 2 }],
    checkpoints: [{ x: 860, y: 456 }, { x: 2340, y: 416 }],
    shards: [
      { x: 610, y: 270 },
      { x: 1340, y: 480 },
      { x: 2090, y: 250 }
    ],
    decos: [
      { key: 'deco_world7_b', x: 240, y: 560 },
      { key: 'deco_world7_a', x: 2540, y: 420 }
    ]
  },
  {
    id: '7-3',
    worldId: 7,
    width: 3100,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2940, y: 480 },
    tutorialHint: 'Unite all four forms to mend the Paradox Core!',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 280, y: 430, w: 180, h: 164 },
      { x: 800, y: 636, w: 540, h: 84 },
      { x: 1680, y: 580, w: 480, h: 140 },
      { x: 2420, y: 560, w: 680, h: 160 }
    ],
    rollingStones: [{ x: 520, y: 590, vx: 180 }],
    switches: [{ id: 'g1', x: 1080, y: 618 }],
    gates: [{ id: 'g1', x: 2680, y: 448, h: 112 }],
    winds: [{ x: 1420, y: 220, w: 130, h: 440 }],
    fragileWalls: [{ x: 1960, y: 484, h: 96 }],
    movingPlatforms: [{ x: 2200, y: 570, dx: 140, dy: 0, duration: 2000 }],
    checkpoints: [{ x: 860, y: 572 }, { x: 1740, y: 516 }],
    shards: [
      { x: 370, y: 606 },
      { x: 740, y: 520 },
      { x: 1485, y: 280 },
      { x: 2260, y: 480 }
    ],
    decos: [
      { key: 'deco_world7_a', x: 1200, y: 576 },
      { key: 'deco_world7_c', x: 2540, y: 520 }
    ]
  }
];
