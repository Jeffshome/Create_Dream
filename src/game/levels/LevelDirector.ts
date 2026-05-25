import type { EnemySpawnConfig, RoomConfig } from './waveConfigs';

export interface WaveEvent {
  roomId: string;
  waveId: string;
  locked: boolean;
  spawns: EnemySpawnConfig[];
  boss: boolean;
}

export class LevelDirector {
  private readonly rooms: RoomConfig[];
  private currentRoom: RoomConfig | null = null;
  private currentWaveIndex = -1;
  private remainingEnemies = 0;
  completed = false;

  constructor(rooms: RoomConfig[]) {
    this.rooms = rooms;
  }

  startRoom(roomId: string): WaveEvent {
    const room = this.rooms.find((candidate) => candidate.id === roomId);
    if (!room) throw new Error(`Unknown room: ${roomId}`);
    if (room.waves.length === 0) throw new Error(`Room has no waves: ${roomId}`);

    this.currentRoom = room;
    this.currentWaveIndex = 0;
    return this.createWaveEvent(room.waves[0].id, true, room.waves[0].enemies);
  }

  enemyDefeated(): WaveEvent | null {
    if (!this.currentRoom) return null;
    this.remainingEnemies = Math.max(0, this.remainingEnemies - 1);
    if (this.remainingEnemies > 0) return null;

    const nextIndex = this.currentWaveIndex + 1;
    if (nextIndex < this.currentRoom.waves.length) {
      this.currentWaveIndex = nextIndex;
      const wave = this.currentRoom.waves[nextIndex];
      return this.createWaveEvent(wave.id, true, wave.enemies);
    }

    const wasBoss = this.currentRoom.boss === true;
    if (wasBoss) this.completed = true;
    const event = this.createWaveEvent(wasBoss ? 'completed' : 'room-clear', false, []);
    this.currentRoom = null;
    this.currentWaveIndex = -1;
    return event;
  }

  private createWaveEvent(waveId: string, locked: boolean, spawns: EnemySpawnConfig[]): WaveEvent {
    if (!this.currentRoom) throw new Error('Cannot create wave event without an active room');
    this.remainingEnemies = spawns.reduce((total, spawn) => total + spawn.count, 0);
    return {
      roomId: this.currentRoom.id,
      waveId,
      locked,
      spawns,
      boss: this.currentRoom.boss === true,
    };
  }
}
