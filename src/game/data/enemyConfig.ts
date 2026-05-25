export const gruntConfig = {
  maxHp: 36,
  moveSpeed: 90,
  attackRange: 58,
  damage: 8,
  attackCooldownMs: 950,
};

export const rangedConfig = {
  maxHp: 28,
  moveSpeed: 82,
  minDistance: 180,
  maxDistance: 360,
  damage: 7,
  shotSpeed: 230,
  shotCooldownMs: 1400,
  projectileLifetimeMs: 2600,
};

export const bossConfig = {
  maxHp: 220,
  moveSpeed: 72,
  attackRange: 86,
  damage: 16,
  attackCooldownMs: 1250,
  phaseTwoThreshold: 0.45,
};
