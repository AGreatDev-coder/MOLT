export const WORLD_2_LEVELS = [

  {
    id: '2-1',
    worldId: 2,
    width: 2600,
    height: 720,
    spawn: { x: 100, y: 580 },
    exit: { x: 2440, y: 480 },
    tutorialHint: 'Press SHIFT (or 3) to unfold into Paper Bird! Hold SPACE to glide and press SPACE to flap.',
    platforms: [
      { x: 0, y: 656, w: 520, h: 64 },
      { x: 820, y: 620, w: 380, h: 100 },
      { x: 1520, y: 580, w: 360, h: 140 },
      { x: 2180, y: 576, w: 420, h: 144 }
    ],
    winds: [
      { x: 600, y: 260, w: 130, h: 420 },
      { x: 1920, y: 240, w: 150, h: 440 }
    ],
    spikes: [{ x: 1200, y: 696, count: 4 }],
    checkpoints: [{ x: 880, y: 556 }, { x: 1580, y: 516 }],
    shards: [
      { x: 665, y: 340 },
      { x: 1340, y: 430 },
      { x: 1995, y: 300 }
    ],
    decos: [
      { key: 'deco_world2_a', x: 220, y: 620 },
      { key: 'deco_world2_a', x: 1680, y: 544 }
    ]
  },

  {
    id: '2-2',
    worldId: 2,
    width: 2800,
    height: 720,
    spawn: { x: 100, y: 580 },
    exit: { x: 2640, y: 340 },
    tutorialHint: 'Ride luminous updrafts as the Paper Bird to soar over crystal hazards.',
    platforms: [
      { x: 0, y: 656, w: 460, h: 64 },
      { x: 740, y: 520, w: 280, h: 40 },
      { x: 1280, y: 640, w: 420, h: 80 },
      { x: 1940, y: 480, w: 280, h: 40 },
      { x: 2440, y: 436, w: 360, h: 284 }
    ],
    winds: [
      { x: 520, y: 200, w: 140, h: 480 },
      { x: 1740, y: 180, w: 150, h: 500 }
    ],
    spikes: [
      { x: 1020, y: 696, count: 4 },
      { x: 1460, y: 616, count: 2 }
    ],
    checkpoints: [{ x: 840, y: 456 }, { x: 2040, y: 416 }],
    shards: [
      { x: 590, y: 260 },
      { x: 1120, y: 380 },
      { x: 1815, y: 240 }
    ],
    decos: [
      { key: 'deco_world2_a', x: 180, y: 620 },
      { key: 'deco_world2_a', x: 2520, y: 400 }
    ]
  },

  {
    id: '2-3',
    worldId: 2,
    width: 2900,
    height: 720,
    spawn: { x: 90, y: 580 },
    exit: { x: 2740, y: 510 },
    tutorialHint: 'Land on high crystal switches or push crates across moving platforms.',
    platforms: [
      { x: 0, y: 656, w: 460, h: 64 },
      { x: 860, y: 540, w: 320, h: 48 },
      { x: 1380, y: 360, w: 240, h: 36 },
      { x: 1560, y: 656, w: 500, h: 64 },
      { x: 2380, y: 606, w: 520, h: 114 }
    ],
    movingPlatforms: [
      { x: 540, y: 600, dx: 200, dy: -30, duration: 2400 },
      { x: 2120, y: 610, dx: 180, dy: 0, duration: 2200 }
    ],
    winds: [{ x: 1200, y: 180, w: 120, h: 460 }],
    switches: [{ id: 'g1', x: 1490, y: 342 }],
    gates: [{ id: 'g1', x: 2540, y: 494, h: 112 }],
    checkpoints: [{ x: 920, y: 476 }, { x: 1620, y: 592 }],
    shards: [
      { x: 640, y: 480 },
      { x: 1260, y: 230 },
      { x: 2210, y: 490 }
    ],
    decos: [{ key: 'deco_world2_a', x: 1780, y: 620 }]
  },

  {
    id: '2-4',
    worldId: 2,
    width: 3000,
    height: 720,
    spawn: { x: 90, y: 580 },
    exit: { x: 2840, y: 520 },
    tutorialHint: 'Switch between Paper Ball and Paper Bird mid-journey!',
    platforms: [
      { x: 0, y: 656, w: 720, h: 64 },
      { x: 340, y: 460, w: 200, h: 154 },
      { x: 1080, y: 580, w: 460, h: 140 },
      { x: 1860, y: 656, w: 480, h: 64 },
      { x: 2520, y: 616, w: 480, h: 104 }
    ],
    fragileWalls: [
      { x: 1360, y: 484, h: 96 },
      { x: 2660, y: 520, h: 96 }
    ],
    winds: [
      { x: 820, y: 220, w: 150, h: 450 },
      { x: 2360, y: 240, w: 120, h: 440 }
    ],
    fallingPlatforms: [{ x: 1640, y: 570 }],
    checkpoints: [{ x: 1140, y: 516 }, { x: 1940, y: 592 }],
    shards: [
      { x: 440, y: 626 },
      { x: 895, y: 290 },
      { x: 1690, y: 510 },
      { x: 2420, y: 290 }
    ],
    decos: [
      { key: 'deco_world2_a', x: 200, y: 620 },
      { key: 'deco_world2_a', x: 2080, y: 620 }
    ]
  },

  {
    id: '2-5',
    worldId: 2,
    width: 3100,
    height: 760,
    spawn: { x: 90, y: 620 },
    exit: { x: 2930, y: 250 },
    tutorialHint: 'Ascend the crystal spire using updrafts, switches, and fast Ball dashes.',
    platforms: [
      { x: 0, y: 696, w: 540, h: 64 },
      { x: 720, y: 620, w: 380, h: 140 },
      { x: 1320, y: 540, w: 420, h: 220 },
      { x: 1960, y: 450, w: 420, h: 310 },
      { x: 2580, y: 346, w: 520, h: 414 },
      { x: 1440, y: 320, w: 180, h: 36 }
    ],
    winds: [
      { x: 560, y: 260, w: 120, h: 480 },
      { x: 1140, y: 220, w: 130, h: 520 },
      { x: 1780, y: 180, w: 130, h: 540 },
      { x: 2410, y: 140, w: 130, h: 540 }
    ],
    fragileWalls: [{ x: 2140, y: 354, h: 96 }],
    switches: [{ id: 'g1', x: 1530, y: 302 }],
    gates: [{ id: 'g1', x: 2760, y: 234, h: 112 }],
    spikes: [{ x: 860, y: 596, count: 2 }],
    checkpoints: [{ x: 760, y: 556 }, { x: 2020, y: 386 }],
    shards: [
      { x: 620, y: 330 },
      { x: 1205, y: 280 },
      { x: 1845, y: 240 },
      { x: 2475, y: 190 }
    ],
    decos: [{ key: 'deco_world2_a', x: 2640, y: 310 }]
  }
];
