export const COSMETIC_SKINS = [
  {
    id: 'classic',
    name: 'Ivory Parchment',
    description: 'MOLT’s original warm cream origami paper.',
    requiredShards: 0,
    primaryHex: '#fbf4e4',
    accentHex: '#e5a93c',
    trailHex: '#ffe29a',
    primaryNum: 0xfbf4e4,
    accentNum: 0xe5a93c,
    trailNum: 0xffe29a
  },
  {
    id: 'sakura',
    name: 'Sakura Blossom',
    description: 'Delicate pink paper infused with forest petals.',
    requiredShards: 4,
    primaryHex: '#ffd7e2',
    accentHex: '#e86a92',
    trailHex: '#ffb5cb',
    primaryNum: 0xffd7e2,
    accentNum: 0xe86a92,
    trailNum: 0xffb5cb
  },
  {
    id: 'azure',
    name: 'Crystal Azure',
    description: 'Luminous cave-blue parchment with cyan creases.',
    requiredShards: 12,
    primaryHex: '#d4f3ff',
    accentHex: '#3fa9e0',
    trailHex: '#7be0ff',
    primaryNum: 0xd4f3ff,
    accentNum: 0x3fa9e0,
    trailNum: 0x7be0ff
  },
  {
    id: 'emerald',
    name: 'Whispering Jade',
    description: 'Emerald leaf-woven paper from the ancient grove.',
    requiredShards: 22,
    primaryHex: '#d7f7e3',
    accentHex: '#3e9e6d',
    trailHex: '#84e3ad',
    primaryNum: 0xd7f7e3,
    accentNum: 0x3e9e6d,
    trailNum: 0x84e3ad
  },
  {
    id: 'celestial',
    name: 'Celestial Gold',
    description: 'Radiant gilded paper of the Sky Temple.',
    requiredShards: 35,
    primaryHex: '#fff3c4',
    accentHex: '#f09c2b',
    trailHex: '#ffe97d',
    primaryNum: 0xfff3c4,
    accentNum: 0xf09c2b,
    trailNum: 0xffe97d
  },
  {
    id: 'clockwork',
    name: 'Clockwork Brass',
    description: 'Burnished copper and bronze parchment from the Gearworks.',
    requiredShards: 45,
    primaryHex: '#f5d2a4',
    accentHex: '#b8682c',
    trailHex: '#ffb85c',
    primaryNum: 0xf5d2a4,
    accentNum: 0xb8682c,
    trailNum: 0xffb85c
  },
  {
    id: 'prism',
    name: 'Mirror Prism',
    description: 'Reflective silver-violet foil from the Mirror Maze.',
    requiredShards: 58,
    primaryHex: '#f3d9ff',
    accentHex: '#d946ef',
    trailHex: '#ff7be5',
    primaryNum: 0xf3d9ff,
    accentNum: 0xd946ef,
    trailNum: 0xff7be5
  },
  {
    id: 'abyssal',
    name: 'Abyssal Ink',
    description: 'Deep ocean-teal manuscript paper from sunken archives.',
    requiredShards: 70,
    primaryHex: '#b8f2ec',
    accentHex: '#158080',
    trailHex: '#5ff5e6',
    primaryNum: 0xb8f2ec,
    accentNum: 0x158080,
    trailNum: 0x5ff5e6
  },
  {
    id: 'neonrift',
    name: 'Neon Rift',
    description: 'Electric cyan-charged parchment from Fractured Reality.',
    requiredShards: 82,
    primaryHex: '#c9fcff',
    accentHex: '#9333ea',
    trailHex: '#4df5ff',
    primaryNum: 0xc9fcff,
    accentNum: 0x9333ea,
    trailNum: 0x4df5ff
  },
  {
    id: 'crimson',
    name: 'Crimson Scroll',
    description: 'Sacred scarlet and antique gold temple parchment.',
    requiredShards: 95,
    primaryHex: '#ffd1d6',
    accentHex: '#b91c1c',
    trailHex: '#ffc766',
    primaryNum: 0xffd1d6,
    accentNum: 0xb91c1c,
    trailNum: 0xffc766
  },
  {
    id: 'starlight',
    name: 'Starlight Folio',
    description: 'Cosmic indigo and silver constellation paper.',
    requiredShards: 108,
    primaryHex: '#dce4ff',
    accentHex: '#4f46e5',
    trailHex: '#ffdf80',
    primaryNum: 0xdce4ff,
    accentNum: 0x4f46e5,
    trailNum: 0xffdf80
  },
  {
    id: 'finalfold',
    name: 'Radiant Final Fold',
    description: 'Masterwork pearl-white and divine gold origami paper.',
    requiredShards: 120,
    primaryHex: '#ffffff',
    accentHex: '#eab308',
    trailHex: '#fff3b8',
    primaryNum: 0xffffff,
    accentNum: 0xeab308,
    trailNum: 0xfff3b8
  }
];

export function getSkinById(id) {
  return COSMETIC_SKINS.find((s) => s.id === id) || COSMETIC_SKINS[0];
}
