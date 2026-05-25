import { describe, expect, it } from 'vitest';
import { AttackBox } from '../../src/game/combat/AttackBox';
import { resolveHit } from '../../src/game/combat/DamageSystem';
import type { FighterSnapshot } from '../../src/game/types';

const player: FighterSnapshot = {
  id: 'player',
  faction: 'player',
  hp: 100,
  maxHp: 100,
  invulnerableUntil: 0,
  x: 10,
  y: 0,
  airborne: false,
};

const enemy: FighterSnapshot = {
  id: 'enemy-1',
  faction: 'enemy',
  hp: 40,
  maxHp: 40,
  invulnerableUntil: 0,
  x: 30,
  y: 0,
  airborne: false,
};

describe('resolveHit', () => {
  it('applies damage, knockback, and hitstun to an opposing target', () => {
    const attack = new AttackBox({
      id: 'combo-1',
      ownerId: player.id,
      ownerFaction: player.faction,
      damage: 12,
      knockbackX: 180,
      knockbackY: -80,
      hitstunMs: 220,
      now: 100,
    });

    expect(resolveHit(attack, enemy, 100)).toEqual({
      targetId: 'enemy-1',
      damage: 12,
      nextHp: 28,
      defeated: false,
      knockbackX: 180,
      knockbackY: -80,
      hitstunMs: 220,
    });
  });

  it('ignores same faction, invulnerable, and repeated targets', () => {
    const attack = new AttackBox({
      id: 'combo-1',
      ownerId: player.id,
      ownerFaction: player.faction,
      damage: 12,
      knockbackX: 180,
      knockbackY: -80,
      hitstunMs: 220,
      now: 100,
    });

    expect(resolveHit(attack, player, 100)).toBeNull();
    expect(resolveHit(attack, { ...enemy, invulnerableUntil: 200 }, 100)).toBeNull();
    expect(resolveHit(attack, enemy, 100)?.nextHp).toBe(28);
    expect(resolveHit(attack, enemy, 120)).toBeNull();
  });

  it('marks defeated targets', () => {
    const attack = new AttackBox({
      id: 'skill-2',
      ownerId: player.id,
      ownerFaction: player.faction,
      damage: 50,
      knockbackX: 80,
      knockbackY: -240,
      hitstunMs: 420,
      now: 100,
    });

    expect(resolveHit(attack, enemy, 100)?.defeated).toBe(true);
  });
});
