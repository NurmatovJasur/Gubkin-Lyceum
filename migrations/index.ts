import * as migration_20261204_183514_initial from './20261204_183514_initial';

export const migrations = [
  {
    up: migration_20261204_183514_initial.up,
    down: migration_20261204_183514_initial.down,
    name: '20261204_183514_initial'
  },
];
