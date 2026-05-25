export type Faction = 'player' | 'enemy';

export interface ActionIntent {
  moveX: -1 | 0 | 1;
  jumpPressed: boolean;
  attackPressed: boolean;
  skill1Pressed: boolean;
  skill2Pressed: boolean;
  dashPressed: boolean;
}

export interface FighterSnapshot {
  id: string;
  faction: Faction;
  hp: number;
  maxHp: number;
  invulnerableUntil: number;
  x: number;
  y: number;
  airborne: boolean;
}
