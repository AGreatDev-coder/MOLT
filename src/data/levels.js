import { WORLD_1_LEVELS } from '../levels/world1.js';
import { WORLD_2_LEVELS } from '../levels/world2.js';
import { WORLD_3_LEVELS } from '../levels/world3.js';
import { WORLD_4_LEVELS } from '../levels/world4.js';
import { WORLD_5_LEVELS } from '../levels/world5.js';
import { WORLD_6_LEVELS } from '../levels/world6.js';
import { WORLD_7_LEVELS } from '../levels/world7.js';
import { WORLD_8_LEVELS } from '../levels/world8.js';
import { WORLD_9_LEVELS } from '../levels/world9.js';
import { WORLD_10_LEVELS } from '../levels/world10.js';

export const ALL_LEVELS = [
  ...WORLD_1_LEVELS,
  ...WORLD_2_LEVELS,
  ...WORLD_3_LEVELS,
  ...WORLD_4_LEVELS,
  ...WORLD_5_LEVELS,
  ...WORLD_6_LEVELS,
  ...WORLD_7_LEVELS,
  ...WORLD_8_LEVELS,
  ...WORLD_9_LEVELS,
  ...WORLD_10_LEVELS
];

export function getLevelData(index) {
  return ALL_LEVELS[index] || ALL_LEVELS[0];
}
