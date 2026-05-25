export const playerConfig = {
  maxHp: 120,
  maxEnergy: 100,
  moveSpeed: 260,
  jumpSpeed: 560,
  dashSpeed: 560,
  dashMs: 180,
  invulnerableMs: 420,
  attacks: {
    attack1: { damage: 10, knockbackX: 150, knockbackY: -60, hitstunMs: 180, cooldownMs: 220 },
    attack2: { damage: 12, knockbackX: 180, knockbackY: -80, hitstunMs: 200, cooldownMs: 240 },
    attack3: { damage: 18, knockbackX: 260, knockbackY: -150, hitstunMs: 280, cooldownMs: 320 },
    skill1: { damage: 24, knockbackX: 320, knockbackY: -80, hitstunMs: 320, cooldownMs: 900, energy: 20 },
    skill2: { damage: 30, knockbackX: 140, knockbackY: -340, hitstunMs: 440, cooldownMs: 1200, energy: 28 },
  },
};

export type PlayerAttackKey = keyof typeof playerConfig.attacks;
