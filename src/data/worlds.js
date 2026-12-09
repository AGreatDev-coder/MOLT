export const WORLDS = [
  {
    id: 1,
    key: 'world1',
    name: 'The Whispering Forest',
    subtitle: 'Magical Enchanted Paper Forest',
    description: 'Emerald canopies, glowing mushrooms, paper waterfalls, and warm golden sunlight filtering through folded branches.',
    unlockedByDefault: true,
    requiredShards: 0,
    theme: {
      skyTop: 0x2c4236,
      skyMid: 0x8b5e57,
      skyBottom: 0xf4b36c,
      sunColor: 0xffe49c,
      mountainFar: 0x3b5949,
      mountainMid: 0x2f4d3d,
      mountainNear: 0x233d30,
      groundTop: 0x52a866,
      groundBody: 0x7a543c,
      accentGlow: 0xffe082,
      musicKey: 'music_forest'
    },
    levels: [
      { id: '1-1', index: 0, name: 'First Fold', subtitle: 'Awaken in the paper glade', totalShards: 3 },
      { id: '1-2', index: 1, name: 'Rolling Canopy', subtitle: 'Become the Paper Ball to shatter fragile walls', totalShards: 3 },
      { id: '1-3', index: 2, name: 'Mossy Mechanisms', subtitle: 'Weigh down ancient paper switches', totalShards: 3 },
      { id: '1-4', index: 3, name: 'Whispering Falls', subtitle: 'Momentum across moving slabs', totalShards: 3 },
      { id: '1-5', index: 4, name: 'Heart of the Grove', subtitle: 'The forest trial before the caves', totalShards: 4 }
    ]
  },
  {
    id: 2,
    key: 'world2',
    name: 'The Crystal Origami Caves',
    subtitle: 'Underground Magical Crystal Kingdom',
    description: 'Deep blue and violet caverns, giant transparent paper crystals, glowing underground rivers, and bioluminescent flora.',
    unlockedByDefault: false,
    requiredShards: 5,
    theme: {
      skyTop: 0x090f24,
      skyMid: 0x17254d,
      skyBottom: 0x264473,
      sunColor: 0x7be8ff,
      mountainFar: 0x131e40,
      mountainMid: 0x1b2d59,
      mountainNear: 0x233b6e,
      groundTop: 0x4fb4e6,
      groundBody: 0x263252,
      accentGlow: 0x7df0ff,
      musicKey: 'music_cave'
    },
    levels: [
      { id: '2-1', index: 5, name: 'Wings of Parchment', subtitle: 'Take flight as the Paper Bird', totalShards: 3 },
      { id: '2-2', index: 6, name: 'Updraft Sanctuary', subtitle: 'Ride thermal currents above crystal spikes', totalShards: 3 },
      { id: '2-3', index: 7, name: 'Echoing Chasm', subtitle: 'Moving crystal slabs & aerial switches', totalShards: 3 },
      { id: '2-4', index: 8, name: 'Shattered Geode', subtitle: 'Combine Ball speed and Bird glide', totalShards: 4 },
      { id: '2-5', index: 9, name: 'Abyssal Spire', subtitle: 'Ascend out of the luminous depths', totalShards: 4 }
    ]
  },
  {
    id: 3,
    key: 'world3',
    name: 'The Sky of a Thousand Folds',
    subtitle: 'Floating Fantasy Islands',
    description: 'Bright sky blue, crisp white clouds, golden sun rays, floating islands, and ancient origami sky temples.',
    unlockedByDefault: false,
    requiredShards: 12,
    theme: {
      skyTop: 0x2f7ec7,
      skyMid: 0x6fb7eb,
      skyBottom: 0xfbe8b8,
      sunColor: 0xfff6c7,
      mountainFar: 0x689bc9,
      mountainMid: 0x8bb6db,
      mountainNear: 0xb7d4ed,
      groundTop: 0xf2ca6b,
      groundBody: 0xc29e7a,
      accentGlow: 0xffe98a,
      musicKey: 'music_sky'
    },
    levels: [
      { id: '3-1', index: 10, name: 'Spanning the Void', subtitle: 'Unfold into the Paper Bridge to guide stones', totalShards: 3 },
      { id: '3-2', index: 11, name: 'Cloud Sanctum', subtitle: 'Crumbling paper tiles & timed gates', totalShards: 4 },
      { id: '3-3', index: 12, name: 'Fourfold Harmony', subtitle: 'Every form in concert', totalShards: 4 },
      { id: '3-4', index: 13, name: 'The Golden Ascent', subtitle: 'Precision platforming above the clouds', totalShards: 4 },
      { id: '3-5', index: 14, name: 'Throne of the Unfolded', subtitle: 'Guardian Boss: Banish the Unfolded King', totalShards: 5, isBoss: true }
    ]
  },
  {
    id: 4,
    key: 'world4',
    name: 'The Clockwork Origami',
    subtitle: 'Ancient Mechanical Paper Civilization',
    description: 'Bronze, copper, and dark espresso machinery with giant rotating paper gears, pistons, and rising steam.',
    unlockedByDefault: false,
    requiredShards: 20,
    theme: {
      skyTop: 0x1f140e,
      skyMid: 0x452b1d,
      skyBottom: 0x7d4c29,
      sunColor: 0xffb35c,
      mountainFar: 0x2e1e15,
      mountainMid: 0x422a1d,
      mountainNear: 0x593926,
      groundTop: 0xd49446,
      groundBody: 0x523728,
      accentGlow: 0xffb85c,
      musicKey: 'music_clockwork'
    },
    levels: [
      { id: '4-1', index: 15, name: 'Brass Pendulum', subtitle: 'Navigate the turning paper gears', totalShards: 3 },
      { id: '4-2', index: 16, name: 'Steamworks Gallery', subtitle: 'Ride thermal steam vents & moving bridges', totalShards: 3 },
      { id: '4-3', index: 17, name: 'The Grand Escapement', subtitle: 'Master clockwork timing and switches', totalShards: 4 }
    ]
  },
  {
    id: 5,
    key: 'world5',
    name: 'The Mirror Maze',
    subtitle: 'Surreal Reflection Dimension',
    description: 'Dark violet, magenta, and silver prism halls with mirrored paper walls, reflective floors, and floating shards.',
    unlockedByDefault: false,
    requiredShards: 26,
    theme: {
      skyTop: 0x140821,
      skyMid: 0x3b124d,
      skyBottom: 0x78256e,
      sunColor: 0xf7b8ff,
      mountainFar: 0x240c36,
      mountainMid: 0x38134f,
      mountainNear: 0x4f1c69,
      groundTop: 0xd9c2f0,
      groundBody: 0x3b224f,
      accentGlow: 0xff7be5,
      musicKey: 'music_mirror'
    },
    levels: [
      { id: '5-1', index: 18, name: 'Silver Glass', subtitle: 'Step into the reflected paper realm', totalShards: 3 },
      { id: '5-2', index: 19, name: 'Prism Corridor', subtitle: 'Roll through mirrored tunnels', totalShards: 3 },
      { id: '5-3', index: 20, name: 'Shattered Symmetry', subtitle: 'Bridge the illusionary chasms', totalShards: 4 }
    ]
  },
  {
    id: 6,
    key: 'world6',
    name: 'The Abyss of Lost Pages',
    subtitle: 'Dark Underwater Paper World',
    description: 'Deep navy and teal currents where torn manuscripts, paper sea creatures, and ink rivers drift through sunken ruins.',
    unlockedByDefault: false,
    requiredShards: 32,
    theme: {
      skyTop: 0x05101f,
      skyMid: 0x0a253d,
      skyBottom: 0x11455e,
      sunColor: 0x62f2e8,
      mountainFar: 0x091c30,
      mountainMid: 0x0e2a42,
      mountainNear: 0x143b57,
      groundTop: 0x2eb8b8,
      groundBody: 0x142b3d,
      accentGlow: 0x5ff5e6,
      musicKey: 'music_abyss'
    },
    levels: [
      { id: '6-1', index: 21, name: 'Sunken Folio', subtitle: 'Glide through slow underwater currents', totalShards: 3 },
      { id: '6-2', index: 22, name: 'Inkwell Trench', subtitle: 'Cross sunken arches with the Paper Bridge', totalShards: 3 },
      { id: '6-3', index: 23, name: 'Leviathan Archive', subtitle: 'Escape the deepest paper ruins', totalShards: 4 }
    ]
  },
  {
    id: 7,
    key: 'world7',
    name: 'The Fractured Reality',
    subtitle: 'Broken Dimensional Universe',
    description: 'Pitch black voids split by electric purple and cyan rifts, shifting platforms, and torn paper geometry.',
    unlockedByDefault: false,
    requiredShards: 38,
    theme: {
      skyTop: 0x05050a,
      skyMid: 0x180b33,
      skyBottom: 0x2c1154,
      sunColor: 0x4df5ff,
      mountainFar: 0x110a24,
      mountainMid: 0x1c103b,
      mountainNear: 0x291554,
      groundTop: 0x4df5ff,
      groundBody: 0x1b142e,
      accentGlow: 0xc86bff,
      musicKey: 'music_fractured'
    },
    levels: [
      { id: '7-1', index: 24, name: 'Torn Seam', subtitle: 'Navigate shifting dimensional slabs', totalShards: 3 },
      { id: '7-2', index: 25, name: 'Glitch Horizon', subtitle: 'Ride unstable rifts as the Paper Bird', totalShards: 3 },
      { id: '7-3', index: 26, name: 'Paradox Core', subtitle: 'Unite all four forms in broken space', totalShards: 4 }
    ]
  },
  {
    id: 8,
    key: 'world8',
    name: 'The Temple of Infinite Folds',
    subtitle: 'Ancient Forbidden Origami Temple',
    description: 'Dark crimson, obsidian, and antique gold halls with giant paper statues, glowing runes, and falling ash.',
    unlockedByDefault: false,
    requiredShards: 44,
    theme: {
      skyTop: 0x120608,
      skyMid: 0x330d14,
      skyBottom: 0x5c1922,
      sunColor: 0xe6b85c,
      mountainFar: 0x24090e,
      mountainMid: 0x380f16,
      mountainNear: 0x4d151e,
      groundTop: 0xd9a84e,
      groundBody: 0x2e171c,
      accentGlow: 0xffc766,
      musicKey: 'music_temple'
    },
    levels: [
      { id: '8-1', index: 27, name: 'Crimson Gate', subtitle: 'Enter the forbidden sanctuary', totalShards: 3 },
      { id: '8-2', index: 28, name: 'Hall of Statues', subtitle: 'Awaken ancient temple mechanisms', totalShards: 3 },
      { id: '8-3', index: 29, name: 'Altar of Ashes', subtitle: 'Ascend beneath the golden spotlights', totalShards: 4 }
    ]
  },
  {
    id: 9,
    key: 'world9',
    name: 'The End of the Story',
    subtitle: 'Collapsing Cosmic Paper Universe',
    description: 'Dark indigo and silver cosmos where orbiting book pages, giant glowing paper rings, and constellations drift.',
    unlockedByDefault: false,
    requiredShards: 50,
    theme: {
      skyTop: 0x07081c,
      skyMid: 0x131640,
      skyBottom: 0x262966,
      sunColor: 0xffe49e,
      mountainFar: 0x0f1233,
      mountainMid: 0x181c4a,
      mountainNear: 0x232861,
      groundTop: 0xc9d6ff,
      groundBody: 0x1f2247,
      accentGlow: 0xffdf80,
      musicKey: 'music_cosmic'
    },
    levels: [
      { id: '9-1', index: 30, name: 'Orbiting Chapters', subtitle: 'Leap across collapsing cosmic pages', totalShards: 3 },
      { id: '9-2', index: 31, name: 'Ring of Constellations', subtitle: 'Soar through stellar updrafts', totalShards: 3 },
      { id: '9-3', index: 32, name: 'The Last Margin', subtitle: 'Cross the edge of the storybook', totalShards: 4 }
    ]
  },
  {
    id: 10,
    key: 'world10',
    name: 'The Final Fold',
    subtitle: 'Ultimate Origami Universe',
    description: 'Radiant white, celestial gold, obsidian, and deep violet geometry with volumetric light beams and grand cosmic architecture.',
    unlockedByDefault: false,
    requiredShards: 56,
    theme: {
      skyTop: 0x1c1130,
      skyMid: 0x4b2e6e,
      skyBottom: 0xfff1c9,
      sunColor: 0xffffff,
      mountainFar: 0x372254,
      mountainMid: 0x593a7d,
      mountainNear: 0x8f6ba8,
      groundTop: 0xffe485,
      groundBody: 0x2c1e3d,
      accentGlow: 0xfff3b8,
      musicKey: 'music_final'
    },
    levels: [
      { id: '10-1', index: 33, name: 'Radiant Horizon', subtitle: 'Walk the luminous celestial origami', totalShards: 3 },
      { id: '10-2', index: 34, name: 'Cathedral of Light', subtitle: 'Every paper form pushed to perfection', totalShards: 4 },
      { id: '10-3', index: 35, name: 'The Final Fold', subtitle: 'Final Boss: Restore the Living Paper Universe', totalShards: 5, isBoss: true }
    ]
  }
];

export function getWorldById(worldId) {
  return WORLDS.find((w) => w.id === worldId) || WORLDS[0];
}

export function getLevelMetaByGlobalIndex(globalIndex) {
  for (const world of WORLDS) {
    for (const level of world.levels) {
      if (level.index === globalIndex) {
        return { world, level };
      }
    }
  }
  return { world: WORLDS[0], level: WORLDS[0].levels[0] };
}

export const TOTAL_LEVELS = 36;
export const TOTAL_WORLDS = 10;
