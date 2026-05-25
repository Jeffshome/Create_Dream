import type { Faction } from '../types';

export interface ProjectileConfig {
  id: string;
  ownerFaction: Faction;
  damage: number;
  knockbackX: number;
  knockbackY: number;
  speed: number;
  lifetimeMs: number;
  createdAt: number;
}

export class ProjectileModel {
  readonly id: string;
  readonly ownerFaction: Faction;
  readonly damage: number;
  readonly knockbackX: number;
  readonly knockbackY: number;
  readonly speed: number;
  readonly lifetimeMs: number;
  readonly createdAt: number;
  consumed = false;

  constructor(config: ProjectileConfig) {
    this.id = config.id;
    this.ownerFaction = config.ownerFaction;
    this.damage = config.damage;
    this.knockbackX = config.knockbackX;
    this.knockbackY = config.knockbackY;
    this.speed = config.speed;
    this.lifetimeMs = config.lifetimeMs;
    this.createdAt = config.createdAt;
  }

  get expiredAt(): number {
    return this.createdAt + this.lifetimeMs;
  }

  isExpired(now: number): boolean {
    return this.consumed || now >= this.expiredAt;
  }

  canHit(targetFaction: Faction, now: number): boolean {
    return !this.isExpired(now) && targetFaction !== this.ownerFaction;
  }

  consume(): void {
    this.consumed = true;
  }

  horizontalVelocity(direction: -1 | 1): { x: number; y: number } {
    return { x: direction * this.speed, y: 0 };
  }
}
