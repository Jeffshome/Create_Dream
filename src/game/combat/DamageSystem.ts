import type { FighterSnapshot } from '../types';
import type { AttackBox } from './AttackBox';
import type { DamageResult } from './CombatState';

export function resolveHit(
  attack: AttackBox,
  target: FighterSnapshot,
  now: number,
): DamageResult | null {
  if (target.faction === attack.ownerFaction) return null;
  if (target.invulnerableUntil > now) return null;
  if (attack.hasHit(target.id)) return null;

  attack.markHit(target.id);
  const nextHp = Math.max(0, target.hp - attack.damage);

  return {
    targetId: target.id,
    damage: attack.damage,
    nextHp,
    defeated: nextHp === 0,
    knockbackX: attack.knockbackX,
    knockbackY: attack.knockbackY,
    hitstunMs: attack.hitstunMs,
  };
}
