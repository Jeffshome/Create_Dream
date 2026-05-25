import { describe, expect, it } from 'vitest';
import { LevelDirector } from '../../src/game/levels/LevelDirector';

describe('LevelDirector', () => {
  it('locks a room, advances waves, and unlocks after room clear', () => {
    const director = new LevelDirector([
      {
        id: 'room-1',
        waves: [
          { id: 'wave-1', enemies: [{ type: 'grunt', count: 2 }] },
          { id: 'wave-2', enemies: [{ type: 'grunt', count: 1 }, { type: 'ranged', count: 1 }] },
        ],
      },
    ]);

    expect(director.startRoom('room-1')).toEqual({
      roomId: 'room-1',
      waveId: 'wave-1',
      locked: true,
      spawns: [{ type: 'grunt', count: 2 }],
      boss: false,
    });

    expect(director.enemyDefeated()).toBeNull();
    expect(director.enemyDefeated()).toEqual({
      roomId: 'room-1',
      waveId: 'wave-2',
      locked: true,
      spawns: [{ type: 'grunt', count: 1 }, { type: 'ranged', count: 1 }],
      boss: false,
    });
    expect(director.enemyDefeated()).toBeNull();
    expect(director.enemyDefeated()).toEqual({
      roomId: 'room-1',
      waveId: 'room-clear',
      locked: false,
      spawns: [],
      boss: false,
    });
  });

  it('emits completed after boss room is cleared', () => {
    const director = new LevelDirector([
      {
        id: 'boss-room',
        waves: [{ id: 'boss-wave', enemies: [{ type: 'boss', count: 1 }] }],
        boss: true,
      },
    ]);

    director.startRoom('boss-room');

    expect(director.enemyDefeated()).toEqual({
      roomId: 'boss-room',
      waveId: 'completed',
      locked: false,
      spawns: [],
      boss: true,
    });
    expect(director.completed).toBe(true);
  });
});
