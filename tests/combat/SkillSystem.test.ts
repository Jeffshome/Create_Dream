import { describe, expect, it } from 'vitest';
import { SkillSystem } from '../../src/game/combat/SkillSystem';

describe('SkillSystem', () => {
  it('uses a skill, spends energy, and starts cooldown', () => {
    const system = new SkillSystem(100, 100);
    const outcome = system.useSkill('skill1', 1000);

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) throw new Error('expected skill use to succeed');
    expect(outcome.skill.id).toBe('skill1');
    expect(outcome.nextEnergy).toBe(80);
    expect(system.getCooldownRemaining('skill1', 1100)).toBe(800);
  });

  it('rejects a skill during cooldown', () => {
    const system = new SkillSystem(100, 100);
    system.useSkill('skill1', 1000);

    expect(system.useSkill('skill1', 1200)).toEqual({
      ok: false,
      reason: 'cooldown',
      remainingMs: 700,
      nextEnergy: 80,
    });
  });

  it('rejects a skill without enough energy', () => {
    const system = new SkillSystem(100, 10);

    expect(system.useSkill('skill2', 1000)).toEqual({
      ok: false,
      reason: 'energy',
      remainingMs: 0,
      nextEnergy: 10,
    });
  });

  it('regenerates energy and reports readiness', () => {
    const system = new SkillSystem(100, 0, 0.1);

    system.regen(300);

    expect(system.currentEnergy).toBe(30);
    expect(system.getStatus('skill2', 1000)).toEqual({
      ready: true,
      cooldownRemaining: 0,
      hasEnergy: true,
    });
  });
});
