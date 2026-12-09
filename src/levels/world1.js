export const WORLD_1_LEVELS = [

  {
    id: '1-1',
    worldId: 1,
    width: 2400,
    height: 720,
    spawn: { x: 110, y: 580 },
    exit: { x: 2240, y: 560 },
    tutorialHint: 'Move with A/D or Arrows. Press SPACE twice to Double Jump!',
    platforms: [
      { x: 0, y: 656, w: 640, h: 64 },
      { x: 760, y: 656, w: 460, h: 64 },
      { x: 930, y: 540, w: 180, h: 32 },
      { x: 1350, y: 656, w: 1050, h: 64 },
      { x: 1520, y: 510, w: 220, h: 32 },
      { x: 1860, y: 390, w: 180, h: 32 }
    ],
    crates: [{ x: 1460, y: 590 }],
    switches: [{ id: 'g1', x: 1710, y: 638 }],
    gates: [{ id: 'g1', x: 1960, y: 544, h: 112 }],
    checkpoints: [{ x: 1390, y: 592 }],
    shards: [
      { x: 1020, y: 492 },
      { x: 1950, y: 340 },
      { x: 2110, y: 604 }
    ],
    decos: [
      { key: 'deco_world1_a', x: 240, y: 586 },
      { key: 'deco_world1_a', x: 1120, y: 586 },
      { key: 'deco_world1_a', x: 2150, y: 586 }
    ]
  },

  {
    id: '1-2',
    worldId: 1,
    width: 2600,
    height: 720,
    spawn: { x: 100, y: 580 },
    exit: { x: 2440, y: 560 },
    tutorialHint: 'Press SHIFT (or 2) to fold into Paper Ball! Roll fast to smash cracked walls & fit low tunnels.',
    platforms: [
      { x: 0, y: 656, w: 960, h: 64 },

      { x: 480, y: 450, w: 280, h: 164 },
      { x: 1100, y: 656, w: 640, h: 64 },
      { x: 1220, y: 510, w: 160, h: 32 },
      { x: 1880, y: 656, w: 720, h: 64 },
      { x: 2020, y: 520, w: 180, h: 32 }
    ],
    fragileWalls: [
      { x: 1480, y: 560, h: 96 },
      { x: 2220, y: 560, h: 96 }
    ],
    spikes: [{ x: 960, y: 696, count: 2 }],
    checkpoints: [{ x: 1150, y: 592 }],
    shards: [
      { x: 620, y: 626 },
      { x: 1300, y: 460 },
      { x: 2110, y: 470 }
    ],
    decos: [
      { key: 'deco_world1_a', x: 210, y: 586 },
      { key: 'deco_world1_a', x: 1940, y: 586 }
    ]
  },

  {
    id: '1-3',
    worldId: 1,
    width: 2700,
    height: 720,
    spawn: { x: 100, y: 580 },
    exit: { x: 2540, y: 560 },
    tutorialHint: 'Push crates onto switches or smash walls as the Paper Ball to clear the path.',
    platforms: [
      { x: 0, y: 656, w: 800, h: 64 },
      { x: 260, y: 530, w: 160, h: 32 },
      { x: 940, y: 656, w: 820, h: 64 },
      { x: 1100, y: 430, w: 260, h: 184 },
      { x: 1900, y: 656, w: 800, h: 64 },
      { x: 2040, y: 520, w: 200, h: 32 }
    ],
    crates: [{ x: 460, y: 590 }, { x: 1520, y: 590 }],
    switches: [
      { id: 'g1', x: 640, y: 638 },
      { id: 'g2', x: 1680, y: 638 }
    ],
    gates: [
      { id: 'g1', x: 740, y: 544, h: 112 },
      { id: 'g2', x: 2340, y: 544, h: 112 }
    ],
    fragileWalls: [{ x: 2160, y: 560, h: 96 }],
    spikes: [{ x: 1760, y: 696, count: 2 }],
    checkpoints: [{ x: 990, y: 592 }],
    shards: [
      { x: 340, y: 480 },
      { x: 1230, y: 626 },
      { x: 2140, y: 470 }
    ],
    decos: [
      { key: 'deco_world1_a', x: 180, y: 586 },
      { key: 'deco_world1_a', x: 2440, y: 586 }
    ]
  },

  {
    id: '1-4',
    worldId: 1,
    width: 2800,
    height: 720,
    spawn: { x: 100, y: 580 },
    exit: { x: 2640, y: 430 },
    tutorialHint: 'Time your jumps onto floating paper slabs and look above for hidden shards!',
    platforms: [
      { x: 0, y: 656, w: 540, h: 64 },
      { x: 920, y: 656, w: 520, h: 64 },
      { x: 1100, y: 470, w: 180, h: 144 },
      { x: 1780, y: 560, w: 320, h: 48 },
      { x: 2340, y: 526, w: 460, h: 194 },
      { x: 1520, y: 360, w: 180, h: 32 }
    ],
    movingPlatforms: [
      { x: 640, y: 600, dx: 180, dy: 0, duration: 2400 },
      { x: 1560, y: 580, dx: 0, dy: -120, duration: 2200 },
      { x: 2160, y: 540, dx: 110, dy: -50, duration: 2100 }
    ],
    fragileWalls: [{ x: 2460, y: 430, h: 96 }],
    checkpoints: [{ x: 970, y: 592 }, { x: 1860, y: 496 }],
    shards: [
      { x: 1190, y: 626 },
      { x: 1610, y: 310 },
      { x: 2540, y: 480 }
    ],
    decos: [
      { key: 'deco_world1_a', x: 220, y: 586 },
      { key: 'deco_world1_a', x: 1000, y: 586 }
    ]
  },

  {
    id: '1-5',
    worldId: 1,
    width: 3000,
    height: 720,
    spawn: { x: 90, y: 580 },
    exit: { x: 2840, y: 470 },
    tutorialHint: 'Combine Creature agility and Paper Ball power to unlock the Crystal Caves!',
    platforms: [
      { x: 0, y: 656, w: 620, h: 64 },
      { x: 760, y: 580, w: 420, h: 140 },
      { x: 880, y: 380, w: 200, h: 158 },
      { x: 1320, y: 656, w: 560, h: 64 },
      { x: 2020, y: 566, w: 980, h: 154 },
      { x: 2180, y: 410, w: 180, h: 32 }
    ],
    movingPlatforms: [{ x: 1900, y: 590, dx: 70, dy: -40, duration: 1900 }],
    crates: [{ x: 1420, y: 590 }],
    switches: [{ id: 'g1', x: 1650, y: 638 }],
    gates: [{ id: 'g1', x: 1790, y: 544, h: 112 }],
    fragileWalls: [
      { x: 520, y: 560, h: 96 },
      { x: 2480, y: 470, h: 96 }
    ],
    spikes: [
      { x: 620, y: 696, count: 2 },
      { x: 2280, y: 542, count: 2 }
    ],
    checkpoints: [{ x: 800, y: 516 }, { x: 2080, y: 502 }],
    shards: [
      { x: 980, y: 550 },
      { x: 1540, y: 540 },
      { x: 2270, y: 360 },
      { x: 2680, y: 520 }
    ],
    decos: [
      { key: 'deco_world1_a', x: 200, y: 586 },
      { key: 'deco_world1_a', x: 2740, y: 496 }
    ]
  }
];
