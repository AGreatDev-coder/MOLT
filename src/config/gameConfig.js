import Phaser from 'phaser';

export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

export const PAPER_FORMS = {
  CREATURE: 'creature',
  BALL: 'ball',
  BIRD: 'bird',
  BRIDGE: 'bridge'
};

export const FORM_META = {
  [PAPER_FORMS.CREATURE]: {
    id: PAPER_FORMS.CREATURE,
    name: 'Origami Creature',
    shortName: 'Creature',
    keyHint: '1',
    color: '#fbf4e4',
    accent: '#e5a93c',
    description: 'Walk, double-jump, and push crates.',
    unlockLevel: 0
  },
  [PAPER_FORMS.BALL]: {
    id: PAPER_FORMS.BALL,
    name: 'Paper Ball',
    shortName: 'Ball',
    keyHint: '2',
    color: '#f7d89c',
    accent: '#d96b38',
    description: 'Roll fast, fit narrow tunnels, smash fragile walls, press heavy switches.',
    unlockLevel: 1
  },
  [PAPER_FORMS.BIRD]: {
    id: PAPER_FORMS.BIRD,
    name: 'Paper Bird',
    shortName: 'Bird',
    keyHint: '3',
    color: '#bdeeff',
    accent: '#3fa9e0',
    description: 'Glide, flap across gaps, and ride wind updrafts.',
    unlockLevel: 5
  },
  [PAPER_FORMS.BRIDGE]: {
    id: PAPER_FORMS.BRIDGE,
    name: 'Paper Bridge',
    shortName: 'Bridge',
    keyHint: '4',
    color: '#ffe6a3',
    accent: '#c4832b',
    description: 'Unfold into a sturdy bridge so rolling stones & crates can cross.',
    unlockLevel: 10
  }
};

export function createPhaserConfig(scenes) {
  return {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: '#1a1423',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME_WIDTH,
      height: GAME_HEIGHT
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 1280 },
        debug: false
      }
    },
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: false
    },
    input: {
      activePointers: 4
    },
    scene: scenes
  };
}
