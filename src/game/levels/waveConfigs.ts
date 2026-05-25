export type EnemyType = 'grunt' | 'ranged' | 'boss';

export interface EnemySpawnConfig {
  type: EnemyType;
  count: number;
}

export interface WaveConfig {
  id: string;
  enemies: EnemySpawnConfig[];
}

export interface RoomConfig {
  id: string;
  waves: WaveConfig[];
  boss?: boolean;
}

export const mvpRooms: RoomConfig[] = [
  {
    id: 'gate',
    waves: [
      { id: 'gate-1', enemies: [{ type: 'grunt', count: 2 }] },
      { id: 'gate-2', enemies: [{ type: 'grunt', count: 2 }, { type: 'ranged', count: 1 }] },
    ],
  },
  {
    id: 'boss-court',
    boss: true,
    waves: [{ id: 'boss', enemies: [{ type: 'boss', count: 1 }] }],
  },
];
