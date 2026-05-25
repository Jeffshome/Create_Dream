import { describe, expect, it } from 'vitest';
import { ProjectileModel } from '../../src/game/combat/Projectile';

describe('ProjectileModel', () => {
  it('expires after its lifetime', () => {
    const projectile = new ProjectileModel({
      id: 'shot-1',
      ownerFaction: 'enemy',
      damage: 7,
      knockbackX: 80,
      knockbackY: -40,
      speed: 230,
      lifetimeMs: 1000,
      createdAt: 500,
    });

    expect(projectile.isExpired(1499)).toBe(false);
    expect(projectile.isExpired(1500)).toBe(true);
  });

  it('hits only opposing factions and can be consumed', () => {
    const projectile = new ProjectileModel({
      id: 'shot-1',
      ownerFaction: 'enemy',
      damage: 7,
      knockbackX: 80,
      knockbackY: -40,
      speed: 230,
      lifetimeMs: 1000,
      createdAt: 500,
    });

    expect(projectile.canHit('enemy', 600)).toBe(false);
    expect(projectile.canHit('player', 600)).toBe(true);
    projectile.consume();
    expect(projectile.canHit('player', 700)).toBe(false);
  });

  it('creates horizontal velocity toward the target side', () => {
    const projectile = new ProjectileModel({
      id: 'shot-1',
      ownerFaction: 'enemy',
      damage: 7,
      knockbackX: 80,
      knockbackY: -40,
      speed: 230,
      lifetimeMs: 1000,
      createdAt: 500,
    });

    expect(projectile.horizontalVelocity(1)).toEqual({ x: 230, y: 0 });
    expect(projectile.horizontalVelocity(-1)).toEqual({ x: -230, y: 0 });
  });
});
