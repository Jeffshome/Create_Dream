import { skillConfig, type SkillDefinition, type SkillId } from '../data/skillConfig';

export interface SkillUseResult {
  ok: true;
  skill: SkillDefinition;
  nextEnergy: number;
  readyAt: number;
}

export interface SkillUseFailure {
  ok: false;
  reason: 'cooldown' | 'energy';
  remainingMs: number;
  nextEnergy: number;
}

export type SkillUseOutcome = SkillUseResult | SkillUseFailure;

export class SkillSystem {
  private readonly readyAt = new Map<SkillId, number>();
  private energy: number;

  constructor(
    private readonly maxEnergy: number,
    initialEnergy = maxEnergy,
    private readonly energyRegenPerMs = 0,
  ) {
    this.energy = Math.min(maxEnergy, initialEnergy);
  }

  get currentEnergy(): number {
    return this.energy;
  }

  setEnergy(value: number): void {
    this.energy = Math.max(0, Math.min(this.maxEnergy, value));
  }

  regen(deltaMs: number): number {
    this.setEnergy(this.energy + deltaMs * this.energyRegenPerMs);
    return this.energy;
  }

  canUse(skillId: SkillId, now: number): boolean {
    const skill = skillConfig[skillId];
    return this.getCooldownRemaining(skillId, now) === 0 && this.energy >= skill.energyCost;
  }

  getCooldownRemaining(skillId: SkillId, now: number): number {
    return Math.max(0, (this.readyAt.get(skillId) ?? 0) - now);
  }

  getStatus(skillId: SkillId, now: number): { ready: boolean; cooldownRemaining: number; hasEnergy: boolean } {
    const cooldownRemaining = this.getCooldownRemaining(skillId, now);
    return {
      ready: cooldownRemaining === 0 && this.energy >= skillConfig[skillId].energyCost,
      cooldownRemaining,
      hasEnergy: this.energy >= skillConfig[skillId].energyCost,
    };
  }

  useSkill(skillId: SkillId, now: number): SkillUseOutcome {
    const skill = skillConfig[skillId];
    const remainingMs = this.getCooldownRemaining(skillId, now);
    if (remainingMs > 0) {
      return { ok: false, reason: 'cooldown', remainingMs, nextEnergy: this.energy };
    }
    if (this.energy < skill.energyCost) {
      return { ok: false, reason: 'energy', remainingMs: 0, nextEnergy: this.energy };
    }

    this.energy -= skill.energyCost;
    const readyAt = now + skill.cooldownMs;
    this.readyAt.set(skillId, readyAt);
    return { ok: true, skill, nextEnergy: this.energy, readyAt };
  }
}
