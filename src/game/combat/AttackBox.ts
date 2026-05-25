import type { AttackBoxConfig } from './CombatState';
import type { Faction } from '../types';

export class AttackBox {
  readonly id: string;
  readonly ownerId: string;
  readonly ownerFaction: Faction;
  readonly damage: number;
  readonly knockbackX: number;
  readonly knockbackY: number;
  readonly hitstunMs: number;
  readonly createdAt: number;
  private readonly hitTargets = new Set<string>();

  constructor(config: AttackBoxConfig) {
    this.id = config.id;
    this.ownerId = config.ownerId;
    this.ownerFaction = config.ownerFaction;
    this.damage = config.damage;
    this.knockbackX = config.knockbackX;
    this.knockbackY = config.knockbackY;
    this.hitstunMs = config.hitstunMs;
    this.createdAt = config.now;
  }

  hasHit(targetId: string): boolean {
    return this.hitTargets.has(targetId);
  }

  markHit(targetId: string): void {
    this.hitTargets.add(targetId);
  }
}
