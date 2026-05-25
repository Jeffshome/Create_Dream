import type { Faction } from '../types';

export interface AttackBoxConfig {
  id: string;
  ownerId: string;
  ownerFaction: Faction;
  damage: number;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
  now: number;
}

export interface DamageResult {
  targetId: string;
  damage: number;
  nextHp: number;
  defeated: boolean;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
}
