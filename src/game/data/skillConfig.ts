export type SkillId = 'attack1' | 'attack2' | 'attack3' | 'skill1' | 'skill2' | 'dash';

export interface SkillDefinition {
  id: SkillId;
  label: string;
  damage: number;
  energyCost: number;
  cooldownMs: number;
  lockMs: number;
  hitboxWidth: number;
  hitboxHeight: number;
  hitboxOffsetX: number;
  hitboxOffsetY: number;
  knockbackX: number;
  knockbackY: number;
  effectKey: string;
  movementX: number;
  invulnerableMs: number;
}

export const skillConfig: Record<SkillId, SkillDefinition> = {
  attack1: {
    id: 'attack1',
    label: '一段',
    damage: 10,
    energyCost: 0,
    cooldownMs: 170,
    lockMs: 190,
    hitboxWidth: 82,
    hitboxHeight: 58,
    hitboxOffsetX: 46,
    hitboxOffsetY: -6,
    knockbackX: 140,
    knockbackY: -50,
    effectKey: 'effect-slash',
    movementX: 0,
    invulnerableMs: 0,
  },
  attack2: {
    id: 'attack2',
    label: '二段',
    damage: 12,
    energyCost: 0,
    cooldownMs: 210,
    lockMs: 230,
    hitboxWidth: 98,
    hitboxHeight: 62,
    hitboxOffsetX: 54,
    hitboxOffsetY: -8,
    knockbackX: 180,
    knockbackY: -80,
    effectKey: 'effect-slash-wide',
    movementX: 0,
    invulnerableMs: 0,
  },
  attack3: {
    id: 'attack3',
    label: '三段',
    damage: 18,
    energyCost: 0,
    cooldownMs: 300,
    lockMs: 330,
    hitboxWidth: 112,
    hitboxHeight: 70,
    hitboxOffsetX: 62,
    hitboxOffsetY: -12,
    knockbackX: 260,
    knockbackY: -170,
    effectKey: 'effect-slam',
    movementX: 0,
    invulnerableMs: 0,
  },
  skill1: {
    id: 'skill1',
    label: '突进横扫',
    damage: 24,
    energyCost: 20,
    cooldownMs: 900,
    lockMs: 280,
    hitboxWidth: 148,
    hitboxHeight: 76,
    hitboxOffsetX: 82,
    hitboxOffsetY: -8,
    knockbackX: 320,
    knockbackY: -90,
    effectKey: 'effect-dash-slash',
    movementX: 360,
    invulnerableMs: 180,
  },
  skill2: {
    id: 'skill2',
    label: '上挑气浪',
    damage: 30,
    energyCost: 28,
    cooldownMs: 1250,
    lockMs: 360,
    hitboxWidth: 118,
    hitboxHeight: 138,
    hitboxOffsetX: 66,
    hitboxOffsetY: -46,
    knockbackX: 120,
    knockbackY: -360,
    effectKey: 'effect-uppercut',
    movementX: 0,
    invulnerableMs: 0,
  },
  dash: {
    id: 'dash',
    label: '闪避',
    damage: 0,
    energyCost: 0,
    cooldownMs: 450,
    lockMs: 180,
    hitboxWidth: 0,
    hitboxHeight: 0,
    hitboxOffsetX: 0,
    hitboxOffsetY: 0,
    knockbackX: 0,
    knockbackY: 0,
    effectKey: 'effect-afterimage',
    movementX: 560,
    invulnerableMs: 180,
  },
};
