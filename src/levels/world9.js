export const WORLD_9_LEVELS = [
  {
    id: '9-1',
    worldId: 9,
    width: 2800,
    height: 720,
    spawn: { x: 100, y: 560 },
    exit: { x: 2640, y: 460 },
    tutorialHint: 'Welcome to The End of the Story! Leap across collapsing cosmic book pages.',
    platforms: [
      { x: 0, y: 636, w: 480, h: 84 },
      { x: 1040, y: 580, w: 440, h: 140 },
      { x: 2040, y: 540, w: 760, h: 180 }
    ],
    fallingPlatforms: [
      { x: 580, y: 610 },
      { x: 800, y: 590 },
      { x: 1580, y: 560 },
      { x: 1800, y: 550 }
    ],
    fragileWalls: [{ x: 2360, y: 444, h: 96 }],
    checkpoints: [{ x: 1100, y: 516 }, { x: 2100, y: 476 }],
    shards: [
      { x: 690, y: 520 },
      { x: 1690, y: 480 },
      { x: 2480, y: 480 }
    ],
    decos: [
      { key: 'deco_world9_b', x: 300, y: 240 },
      { key: 'deco_world9_c', x: 1260, y: 530 }
    ]
  },
  {
    id: '9-2',
    worldId: 9,
    width: 2950,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2780, y: 420 },
    tutorialHint: 'Soar through stellar updrafts and guide the starlight orb with Paper Bridge.',
    platforms: [
      { x: 0, y: 636, w: 680, h: 84 },
      { x: 800, y: 636, w: 540, h: 84 },
      { x: 1680, y: 540, w: 460, h: 180 },
      { x: 2420, y: 500, w: 530, h: 220 }
    ],
    rollingStones: [{ x: 480, y: 590, vx: 185 }],
    switches: [{ id: 'g1', x: 1080, y: 618 }],
    gates: [{ id: 'g1', x: 2600, y: 388, h: 112 }],
    winds: [
      { x: 1420, y: 200, w: 140, h: 460 },
      { x: 2200, y: 180, w: 140, h: 460 }
    ],
    checkpoints: [{ x: 860, y: 572 }, { x: 1740, y: 476 }],
    shards: [
      { x: 740, y: 520 },
      { x: 1490, y: 270 },
      { x: 2270, y: 250 }
    ],
    decos: [
      { key: 'deco_world9_a', x: 400, y: 200 },
      { key: 'deco_world9_b', x: 1900, y: 220 }
    ]
  },
  {
    id: '9-3',
    worldId: 9,
    width: 3100,
    height: 720,
    spawn: { x: 90, y: 560 },
    exit: { x: 2940, y: 460 },
    tutorialHint: 'Cross The Last Margin before entering the ultimate origami universe.',
    platforms: [
      { x: 0, y: 636, w: 720, h: 84 },
      { x: 300, y: 430, w: 180, h: 164 },
      { x: 1040, y: 580, w: 480, h: 140 },
      { x: 1880, y: 540, w: 1220, h: 180 }
    ],
    movingPlatforms: [
      { x: 780, y: 600, dx: 160, dy: -20, duration: 1900 },
      { x: 1580, y: 560, dx: 180, dy: -20, duration: 1900 }
    ],
    crates: [{ x: 2100, y: 480 }],
    switches: [{ id: 'g1', x: 2420, y: 522 }],
    gates: [{ id: 'g1', x: 2700, y: 428, h: 112 }],
    spikes: [{ x: 1220, y: 556, count: 2 }],
    checkpoints: [{ x: 1080, y: 516 }, { x: 1940, y: 476 }],
    shards: [
      { x: 390, y: 606 },
      { x: 860, y: 490 },
      { x: 1680, y: 450 },
      { x: 2560, y: 480 }
    ],
    decos: [
      { key: 'deco_world9_c', x: 200, y: 586 },
      { key: 'deco_world9_b', x: 2500, y: 200 }
    ]
  }
];
