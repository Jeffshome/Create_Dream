# Side-Scrolling Xiyou MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a browser-playable Phaser 3 MVP for a cartoon arcade Xiyou side-scrolling action demo with one player, wave rooms, enemies, a boss, combat feedback, and a result screen.

**Architecture:** Use Vite + TypeScript + Phaser 3. Keep Phaser scene orchestration separate from pure gameplay modules so combat, input mapping, and wave progression are testable without a browser canvas.

**Tech Stack:** Vite, TypeScript, Phaser 3, Vitest, jsdom, CSS, npm scripts.

---

## File Structure

- Create `package.json`: npm scripts and dependencies.
- Create `tsconfig.json`: strict TypeScript config for app code.
- Create `vite.config.ts`: Vite and Vitest configuration.
- Create `index.html`: game mount point.
- Create `src/main.ts`: Phaser game bootstrap.
- Create `src/styles.css`: page and canvas layout.
- Create `src/game/config.ts`: Phaser game config.
- Create `src/game/types.ts`: shared gameplay types.
- Create `src/game/input/InputController.ts`: convert keyboard state to action intent.
- Create `src/game/combat/CombatState.ts`: combat constants and helper types.
- Create `src/game/combat/AttackBox.ts`: attack box model and hit tracking.
- Create `src/game/combat/DamageSystem.ts`: pure hit resolution.
- Create `src/game/levels/waveConfigs.ts`: MVP room and boss wave data.
- Create `src/game/levels/LevelDirector.ts`: pure wave progression state.
- Create `src/game/data/playerConfig.ts`: player movement, health, skills, attack values.
- Create `src/game/data/enemyConfig.ts`: enemy and boss stats.
- Create `src/game/scenes/BootScene.ts`: hand off to preloading.
- Create `src/game/scenes/PreloadScene.ts`: generate temporary textures.
- Create `src/game/scenes/GameScene.ts`: playable Phaser scene.
- Create `src/game/scenes/UIScene.ts`: HUD scene.
- Create `src/game/scenes/ResultScene.ts`: win/lose screen.
- Create `src/game/actors/Player.ts`: player actor and action state.
- Create `src/game/actors/Enemy.ts`: small enemy actor.
- Create `src/game/actors/Boss.ts`: boss actor.
- Create `tests/input/InputController.test.ts`: input mapping tests.
- Create `tests/combat/DamageSystem.test.ts`: hit resolution tests.
- Create `tests/levels/LevelDirector.test.ts`: wave progression tests.

## Task 1: Scaffold Web Game Project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.ts`
- Create: `src/styles.css`

- [ ] **Step 1: Create project metadata and scripts**

Write `package.json`:

```json
{
  "name": "create-dream-xiyou-mvp",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc --noEmit && vite build",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "phaser": "^3.90.0"
  },
  "devDependencies": {
    "@vitejs/plugin-basic-ssl": "^2.1.0",
    "typescript": "^5.8.3",
    "vite": "^6.3.5",
    "vitest": "^3.1.4",
    "jsdom": "^26.1.0"
  }
}
```

- [ ] **Step 2: Create TypeScript and Vite configuration**

Write `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true
  },
  "include": ["src", "tests", "vite.config.ts"]
}
```

Write `vite.config.ts`:

```ts
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.ts'],
  },
});
```

- [ ] **Step 3: Create HTML and bootstrap files**

Write `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>造梦西游风横版 Demo</title>
  </head>
  <body>
    <main id="app">
      <div id="game-root"></div>
    </main>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

Write `src/main.ts`:

```ts
import Phaser from 'phaser';
import './styles.css';
import { gameConfig } from './game/config';

new Phaser.Game(gameConfig);
```

Write `src/styles.css`:

```css
html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
}

body {
  background: #15161a;
  color: #f7f1df;
  font-family: Arial, "Microsoft YaHei", sans-serif;
  overflow: hidden;
}

#game-root {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

canvas {
  image-rendering: auto;
}
```

- [ ] **Step 4: Install dependencies**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

- [ ] **Step 5: Commit scaffold**

Run:

```bash
git add package.json package-lock.json tsconfig.json vite.config.ts index.html src/main.ts src/styles.css
git commit -m "chore: scaffold Phaser web project"
```

## Task 2: Pure Gameplay Types, Input, Combat, and Level Tests

**Files:**
- Create: `src/game/types.ts`
- Create: `src/game/input/InputController.ts`
- Create: `src/game/combat/CombatState.ts`
- Create: `src/game/combat/AttackBox.ts`
- Create: `src/game/combat/DamageSystem.ts`
- Create: `src/game/levels/waveConfigs.ts`
- Create: `src/game/levels/LevelDirector.ts`
- Create: `tests/input/InputController.test.ts`
- Create: `tests/combat/DamageSystem.test.ts`
- Create: `tests/levels/LevelDirector.test.ts`

- [ ] **Step 1: Write failing input tests**

Write `tests/input/InputController.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { mapKeysToIntent } from '../../src/game/input/InputController';

describe('mapKeysToIntent', () => {
  it('maps movement and action keys to player intent', () => {
    expect(mapKeysToIntent(new Set(['KeyA', 'KeyJ', 'KeyK']))).toEqual({
      moveX: -1,
      jumpPressed: true,
      attackPressed: true,
      skill1Pressed: false,
      skill2Pressed: false,
      dashPressed: false,
    });
  });

  it('prefers neutral movement when opposite directions are pressed', () => {
    expect(mapKeysToIntent(new Set(['ArrowLeft', 'ArrowRight', 'KeyL'])).moveX).toBe(0);
    expect(mapKeysToIntent(new Set(['ArrowLeft', 'ArrowRight', 'KeyL'])).dashPressed).toBe(true);
  });
});
```

Run: `npm test -- tests/input/InputController.test.ts`

Expected: FAIL because `InputController` does not exist yet.

- [ ] **Step 2: Implement input mapping**

Write `src/game/types.ts`:

```ts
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
```

Write `src/game/input/InputController.ts`:

```ts
import type { ActionIntent } from '../types';

export function mapKeysToIntent(keys: ReadonlySet<string>): ActionIntent {
  const left = keys.has('KeyA') || keys.has('ArrowLeft');
  const right = keys.has('KeyD') || keys.has('ArrowRight');
  const moveX = left === right ? 0 : left ? -1 : 1;

  return {
    moveX,
    jumpPressed: keys.has('KeyK') || keys.has('ArrowUp'),
    attackPressed: keys.has('KeyJ'),
    skill1Pressed: keys.has('KeyU'),
    skill2Pressed: keys.has('KeyI'),
    dashPressed: keys.has('KeyL'),
  };
}

export class InputController {
  private readonly pressedKeys = new Set<string>();

  keyDown(code: string): void {
    this.pressedKeys.add(code);
  }

  keyUp(code: string): void {
    this.pressedKeys.delete(code);
  }

  getIntent(): ActionIntent {
    return mapKeysToIntent(this.pressedKeys);
  }
}
```

Run: `npm test -- tests/input/InputController.test.ts`

Expected: PASS.

- [ ] **Step 3: Write failing combat tests**

Write `tests/combat/DamageSystem.test.ts`:

```ts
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
```

Run: `npm test -- tests/combat/DamageSystem.test.ts`

Expected: FAIL because combat modules do not exist yet.

- [ ] **Step 4: Implement combat modules**

Write `src/game/combat/CombatState.ts`:

```ts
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
```

Write `src/game/combat/AttackBox.ts`:

```ts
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
```

Write `src/game/combat/DamageSystem.ts`:

```ts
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
```

Run: `npm test -- tests/combat/DamageSystem.test.ts`

Expected: PASS.

- [ ] **Step 5: Write failing level director tests**

Write `tests/levels/LevelDirector.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { LevelDirector } from '../../src/game/levels/LevelDirector';

describe('LevelDirector', () => {
  it('locks a room, advances waves, and unlocks after room clear', () => {
    const director = new LevelDirector([
      {
        id: 'room-1',
        waves: [
          { id: 'wave-1', enemies: [{ type: 'grunt', count: 2 }] },
          { id: 'wave-2', enemies: [{ type: 'grunt', count: 1 }] },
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
      spawns: [{ type: 'grunt', count: 1 }],
      boss: false,
    });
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
```

Run: `npm test -- tests/levels/LevelDirector.test.ts`

Expected: FAIL because `LevelDirector` does not exist yet.

- [ ] **Step 6: Implement level data and director**

Write `src/game/levels/waveConfigs.ts`:

```ts
export type EnemyType = 'grunt' | 'boss';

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
      { id: 'gate-2', enemies: [{ type: 'grunt', count: 3 }] },
    ],
  },
  {
    id: 'boss-court',
    boss: true,
    waves: [{ id: 'boss', enemies: [{ type: 'boss', count: 1 }] }],
  },
];
```

Write `src/game/levels/LevelDirector.ts`:

```ts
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
```

Run: `npm test -- tests/levels/LevelDirector.test.ts`

Expected: PASS.

- [ ] **Step 7: Run all pure tests and commit**

Run: `npm test`

Expected: all tests PASS.

Run:

```bash
git add src/game tests
git commit -m "feat: add core gameplay logic"
```

## Task 3: Phaser Scenes, Temporary Assets, and Game Config

**Files:**
- Create: `src/game/config.ts`
- Create: `src/game/scenes/BootScene.ts`
- Create: `src/game/scenes/PreloadScene.ts`
- Create: `src/game/scenes/UIScene.ts`
- Create: `src/game/scenes/ResultScene.ts`
- Modify: `src/main.ts`

- [ ] **Step 1: Create Phaser config and scenes**

Write `src/game/config.ts`:

```ts
import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { GameScene } from './scenes/GameScene';
import { PreloadScene } from './scenes/PreloadScene';
import { ResultScene } from './scenes/ResultScene';
import { UIScene } from './scenes/UIScene';

export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-root',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#15161a',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 1300, x: 0 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, PreloadScene, GameScene, UIScene, ResultScene],
};
```

Write `src/game/scenes/BootScene.ts`:

```ts
import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create(): void {
    this.scene.start('PreloadScene');
  }
}
```

Write `src/game/scenes/PreloadScene.ts`:

```ts
import Phaser from 'phaser';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  create(): void {
    this.createRectTexture('player', 48, 78, 0xf1b33a, 0x35230f);
    this.createRectTexture('grunt', 42, 54, 0x75a64a, 0x253019);
    this.createRectTexture('boss', 84, 118, 0x8a55bd, 0x39214e);
    this.createRectTexture('slash', 90, 28, 0xffd24a, 0x7a4319);
    this.createRectTexture('skill', 116, 44, 0x67c1ff, 0x184767);
    this.scene.start('GameScene');
  }

  private createRectTexture(key: string, width: number, height: number, fill: number, stroke: number): void {
    const graphics = this.make.graphics({ x: 0, y: 0 }, false);
    graphics.fillStyle(fill, 1);
    graphics.fillRoundedRect(2, 2, width - 4, height - 4, 10);
    graphics.lineStyle(4, stroke, 1);
    graphics.strokeRoundedRect(2, 2, width - 4, height - 4, 10);
    graphics.generateTexture(key, width, height);
    graphics.destroy();
  }
}
```

Write `src/game/scenes/UIScene.ts`:

```ts
import Phaser from 'phaser';

export interface HudUpdate {
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  roomText: string;
}

export class UIScene extends Phaser.Scene {
  private hpBar!: Phaser.GameObjects.Rectangle;
  private energyBar!: Phaser.GameObjects.Rectangle;
  private roomLabel!: Phaser.GameObjects.Text;

  constructor() {
    super('UIScene');
  }

  create(): void {
    this.add.rectangle(20, 18, 280, 58, 0x15161a, 0.82).setOrigin(0);
    this.add.text(30, 24, '悟空试炼', { fontSize: '16px', color: '#f7f1df' });
    this.add.rectangle(30, 48, 220, 12, 0x451719).setOrigin(0);
    this.hpBar = this.add.rectangle(30, 48, 220, 12, 0xd94444).setOrigin(0);
    this.add.rectangle(30, 66, 180, 9, 0x12324f).setOrigin(0);
    this.energyBar = this.add.rectangle(30, 66, 180, 9, 0x39a5e8).setOrigin(0);
    this.roomLabel = this.add.text(690, 24, '山门试炼', { fontSize: '16px', color: '#f7f1df' });

    this.game.events.on('hud:update', this.updateHud, this);
  }

  private updateHud(update: HudUpdate): void {
    this.hpBar.width = 220 * Phaser.Math.Clamp(update.hp / update.maxHp, 0, 1);
    this.energyBar.width = 180 * Phaser.Math.Clamp(update.energy / update.maxEnergy, 0, 1);
    this.roomLabel.setText(update.roomText);
  }
}
```

Write `src/game/scenes/ResultScene.ts`:

```ts
import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config';

export class ResultScene extends Phaser.Scene {
  constructor() {
    super('ResultScene');
  }

  create(data: { victory?: boolean }): void {
    const victory = data.victory === true;
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x15161a).setOrigin(0);
    this.add.text(GAME_WIDTH / 2, 210, victory ? '通关成功' : '挑战失败', {
      fontSize: '48px',
      color: victory ? '#ffd24a' : '#ff7b7b',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    this.add.text(GAME_WIDTH / 2, 290, '按 Enter 重新开始', {
      fontSize: '22px',
      color: '#f7f1df',
    }).setOrigin(0.5);

    this.input.keyboard?.once('keydown-ENTER', () => {
      this.scene.start('GameScene');
    });
  }
}
```

- [ ] **Step 2: Build check expects GameScene missing**

Run: `npm run build`

Expected: FAIL because `GameScene` has not been created yet. This confirms config is wired to the future playable scene.

- [ ] **Step 3: Commit scene shell**

Run:

```bash
git add src/game/config.ts src/game/scenes src/main.ts
git commit -m "feat: add Phaser scene shell"
```

## Task 4: Actors and Playable Game Scene

**Files:**
- Create: `src/game/data/playerConfig.ts`
- Create: `src/game/data/enemyConfig.ts`
- Create: `src/game/actors/Player.ts`
- Create: `src/game/actors/Enemy.ts`
- Create: `src/game/actors/Boss.ts`
- Create: `src/game/scenes/GameScene.ts`

- [ ] **Step 1: Create gameplay data**

Write `src/game/data/playerConfig.ts`:

```ts
export const playerConfig = {
  maxHp: 120,
  maxEnergy: 100,
  moveSpeed: 260,
  jumpSpeed: 560,
  dashSpeed: 560,
  dashMs: 180,
  invulnerableMs: 420,
  attacks: {
    attack1: { damage: 10, knockbackX: 150, knockbackY: -60, hitstunMs: 180, cooldownMs: 220 },
    attack2: { damage: 12, knockbackX: 180, knockbackY: -80, hitstunMs: 200, cooldownMs: 240 },
    attack3: { damage: 18, knockbackX: 260, knockbackY: -150, hitstunMs: 280, cooldownMs: 320 },
    skill1: { damage: 24, knockbackX: 320, knockbackY: -80, hitstunMs: 320, cooldownMs: 900, energy: 20 },
    skill2: { damage: 30, knockbackX: 140, knockbackY: -340, hitstunMs: 440, cooldownMs: 1200, energy: 28 },
  },
};
```

Write `src/game/data/enemyConfig.ts`:

```ts
export const gruntConfig = {
  maxHp: 36,
  moveSpeed: 90,
  attackRange: 58,
  damage: 8,
  attackCooldownMs: 950,
};

export const bossConfig = {
  maxHp: 220,
  moveSpeed: 72,
  attackRange: 86,
  damage: 16,
  attackCooldownMs: 1250,
  phaseTwoThreshold: 0.45,
};
```

- [ ] **Step 2: Create player actor**

Write `src/game/actors/Player.ts`:

```ts
import Phaser from 'phaser';
import { playerConfig } from '../data/playerConfig';
import type { ActionIntent, FighterSnapshot } from '../types';

export type PlayerState = 'idle' | 'run' | 'jump' | 'fall' | 'attack' | 'skill' | 'dash' | 'hurt' | 'dead';

export class Player extends Phaser.Physics.Arcade.Sprite {
  readonly fighterId = 'player';
  hp = playerConfig.maxHp;
  energy = playerConfig.maxEnergy;
  invulnerableUntil = 0;
  state: PlayerState = 'idle';
  facing: 1 | -1 = 1;
  private actionLockedUntil = 0;
  private comboStep = 0;
  private lastAttackAt = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setDragX(1400);
    this.setMaxVelocity(620, 900);
  }

  updateFromIntent(intent: ActionIntent, now: number): string | null {
    if (this.hp <= 0) {
      this.state = 'dead';
      this.setVelocityX(0);
      return null;
    }

    if (now < this.actionLockedUntil && this.state !== 'dash') return null;

    if (intent.moveX !== 0) this.facing = intent.moveX;

    if (intent.dashPressed && now >= this.invulnerableUntil) {
      this.state = 'dash';
      this.invulnerableUntil = now + playerConfig.dashMs;
      this.actionLockedUntil = now + playerConfig.dashMs;
      this.setVelocityX(playerConfig.dashSpeed * this.facing);
      return null;
    }

    if (intent.jumpPressed && this.body?.blocked.down) {
      this.setVelocityY(-playerConfig.jumpSpeed);
    }

    if (intent.skill1Pressed && this.energy >= playerConfig.attacks.skill1.energy) {
      this.energy -= playerConfig.attacks.skill1.energy;
      this.state = 'skill';
      this.actionLockedUntil = now + playerConfig.attacks.skill1.cooldownMs;
      return 'skill1';
    }

    if (intent.skill2Pressed && this.energy >= playerConfig.attacks.skill2.energy) {
      this.energy -= playerConfig.attacks.skill2.energy;
      this.state = 'skill';
      this.actionLockedUntil = now + playerConfig.attacks.skill2.cooldownMs;
      return 'skill2';
    }

    if (intent.attackPressed && now - this.lastAttackAt > 120) {
      this.comboStep = this.comboStep >= 3 || now - this.lastAttackAt > 640 ? 1 : this.comboStep + 1;
      this.lastAttackAt = now;
      this.state = 'attack';
      const key = `attack${this.comboStep}`;
      const attack = playerConfig.attacks[key as 'attack1' | 'attack2' | 'attack3'];
      this.actionLockedUntil = now + attack.cooldownMs;
      return key;
    }

    this.setVelocityX(intent.moveX * playerConfig.moveSpeed);
    if (!this.body?.blocked.down) this.state = this.body && this.body.velocity.y < 0 ? 'jump' : 'fall';
    else this.state = intent.moveX === 0 ? 'idle' : 'run';
    this.energy = Math.min(playerConfig.maxEnergy, this.energy + 0.08);
    return null;
  }

  takeDamage(damage: number, knockbackX: number, knockbackY: number, now: number): void {
    if (this.invulnerableUntil > now || this.hp <= 0) return;
    this.hp = Math.max(0, this.hp - damage);
    this.invulnerableUntil = now + playerConfig.invulnerableMs;
    this.state = this.hp === 0 ? 'dead' : 'hurt';
    this.setVelocity(knockbackX, knockbackY);
  }

  snapshot(): FighterSnapshot {
    return {
      id: this.fighterId,
      faction: 'player',
      hp: this.hp,
      maxHp: playerConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !this.body?.blocked.down,
    };
  }
}
```

- [ ] **Step 3: Create enemy and boss actors**

Write `src/game/actors/Enemy.ts`:

```ts
import Phaser from 'phaser';
import { gruntConfig } from '../data/enemyConfig';
import type { FighterSnapshot } from '../types';

export type EnemyState = 'idle' | 'chase' | 'attack' | 'hurt' | 'dead';

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  readonly fighterId: string;
  hp = gruntConfig.maxHp;
  invulnerableUntil = 0;
  state: EnemyState = 'idle';
  lastAttackAt = 0;

  constructor(scene: Phaser.Scene, id: string, x: number, y: number) {
    super(scene, x, y, 'grunt');
    this.fighterId = id;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
  }

  updateAgainst(playerX: number, now: number): boolean {
    if (this.hp <= 0) {
      this.state = 'dead';
      this.setVelocityX(0);
      return false;
    }

    const distance = playerX - this.x;
    if (Math.abs(distance) <= gruntConfig.attackRange && now - this.lastAttackAt > gruntConfig.attackCooldownMs) {
      this.state = 'attack';
      this.lastAttackAt = now;
      this.setVelocityX(0);
      return true;
    }

    this.state = 'chase';
    this.setVelocityX(Math.sign(distance) * gruntConfig.moveSpeed);
    this.setFlipX(distance < 0);
    return false;
  }

  takeHit(damage: number, knockbackX: number, knockbackY: number, now: number): boolean {
    if (this.invulnerableUntil > now || this.hp <= 0) return false;
    this.hp = Math.max(0, this.hp - damage);
    this.invulnerableUntil = now + 160;
    this.state = this.hp === 0 ? 'dead' : 'hurt';
    this.setVelocity(knockbackX, knockbackY);
    if (this.hp === 0) {
      this.disableBody(true, true);
      return true;
    }
    return false;
  }

  snapshot(): FighterSnapshot {
    return {
      id: this.fighterId,
      faction: 'enemy',
      hp: this.hp,
      maxHp: gruntConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !this.body?.blocked.down,
    };
  }
}
```

Write `src/game/actors/Boss.ts`:

```ts
import Phaser from 'phaser';
import { bossConfig } from '../data/enemyConfig';
import type { FighterSnapshot } from '../types';

export type BossState = 'intro' | 'chase' | 'attack' | 'cooldown' | 'hurt' | 'dead';

export class Boss extends Phaser.Physics.Arcade.Sprite {
  readonly fighterId = 'boss';
  hp = bossConfig.maxHp;
  invulnerableUntil = 0;
  state: BossState = 'intro';
  lastAttackAt = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'boss');
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
  }

  updateAgainst(playerX: number, now: number): 'swipe' | 'dash' | 'quake' | null {
    if (this.hp <= 0) {
      this.state = 'dead';
      this.setVelocityX(0);
      return null;
    }

    const distance = playerX - this.x;
    const hpRatio = this.hp / bossConfig.maxHp;
    if (Math.abs(distance) <= bossConfig.attackRange && now - this.lastAttackAt > bossConfig.attackCooldownMs) {
      this.lastAttackAt = now;
      this.state = 'attack';
      this.setVelocityX(0);
      if (hpRatio < bossConfig.phaseTwoThreshold) return now % 2 === 0 ? 'quake' : 'dash';
      return 'swipe';
    }

    this.state = 'chase';
    this.setVelocityX(Math.sign(distance) * bossConfig.moveSpeed);
    this.setFlipX(distance < 0);
    return null;
  }

  takeHit(damage: number, knockbackX: number, knockbackY: number, now: number): boolean {
    if (this.invulnerableUntil > now || this.hp <= 0) return false;
    this.hp = Math.max(0, this.hp - damage);
    this.invulnerableUntil = now + 120;
    this.state = this.hp === 0 ? 'dead' : 'hurt';
    this.setVelocity(knockbackX * 0.35, knockbackY * 0.3);
    if (this.hp === 0) {
      this.disableBody(true, true);
      return true;
    }
    return false;
  }

  snapshot(): FighterSnapshot {
    return {
      id: this.fighterId,
      faction: 'enemy',
      hp: this.hp,
      maxHp: bossConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !this.body?.blocked.down,
    };
  }
}
```

- [ ] **Step 4: Create playable GameScene**

Write `src/game/scenes/GameScene.ts`:

```ts
import Phaser from 'phaser';
import { Boss } from '../actors/Boss';
import { Enemy } from '../actors/Enemy';
import { Player } from '../actors/Player';
import { AttackBox } from '../combat/AttackBox';
import { resolveHit } from '../combat/DamageSystem';
import { bossConfig, gruntConfig } from '../data/enemyConfig';
import { playerConfig } from '../data/playerConfig';
import { InputController } from '../input/InputController';
import { LevelDirector } from '../levels/LevelDirector';
import { mvpRooms, type EnemySpawnConfig } from '../levels/waveConfigs';
import { GAME_HEIGHT, GAME_WIDTH } from '../config';

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private ground!: Phaser.Physics.Arcade.StaticGroup;
  private enemies!: Phaser.Physics.Arcade.Group;
  private inputController = new InputController();
  private director = new LevelDirector(mvpRooms);
  private roomIndex = 0;
  private roomLocked = false;
  private enemyCounter = 0;

  constructor() {
    super('GameScene');
  }

  create(): void {
    this.scene.launch('UIScene');
    this.createWorld();
    this.player = new Player(this, 110, 370);
    this.enemies = this.physics.add.group({ runChildUpdate: false });
    this.physics.add.collider(this.player, this.ground);
    this.physics.add.collider(this.enemies, this.ground);
    this.physics.world.setBounds(0, 0, 2200, GAME_HEIGHT);
    this.cameras.main.setBounds(0, 0, 2200, GAME_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.bindKeyboard();
    this.startNextRoom();
  }

  update(time: number): void {
    const action = this.player.updateFromIntent(this.inputController.getIntent(), time);
    this.player.setFlipX(this.player.facing < 0);
    if (action) this.performPlayerAttack(action, time);

    this.enemies.children.each((child) => {
      if (child instanceof Enemy) {
        if (child.updateAgainst(this.player.x, time)) this.enemyAttack(child, gruntConfig.damage, time);
      }
      if (child instanceof Boss) {
        const attack = child.updateAgainst(this.player.x, time);
        if (attack) this.enemyAttack(child, bossConfig.damage + (attack === 'quake' ? 8 : 0), time);
      }
      return true;
    });

    if (this.roomLocked) {
      const minX = this.roomIndex === 1 ? 900 : 0;
      const maxX = this.roomIndex === 1 ? 1980 : 860;
      this.player.x = Phaser.Math.Clamp(this.player.x, minX + 40, maxX - 40);
    }

    this.game.events.emit('hud:update', {
      hp: this.player.hp,
      maxHp: playerConfig.maxHp,
      energy: this.player.energy,
      maxEnergy: playerConfig.maxEnergy,
      roomText: this.roomLocked ? '战斗中' : '前进',
    });

    if (this.player.hp <= 0) this.endGame(false);
  }

  private createWorld(): void {
    this.add.rectangle(0, 0, 2200, GAME_HEIGHT, 0x83c7ef).setOrigin(0);
    this.add.rectangle(0, 320, 2200, 220, 0x8bcf61).setOrigin(0);
    this.add.rectangle(0, 420, 2200, 120, 0x4e753b).setOrigin(0);
    this.add.text(120, 120, '山门试炼', { fontSize: '36px', color: '#fff7d1', fontStyle: 'bold' });
    this.add.text(1020, 120, '妖王庭院', { fontSize: '36px', color: '#fff7d1', fontStyle: 'bold' });
    this.ground = this.physics.add.staticGroup();
    this.ground.add(this.add.rectangle(1100, 502, 2200, 76, 0x304529));
  }

  private bindKeyboard(): void {
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => this.inputController.keyDown(event.code));
    this.input.keyboard?.on('keyup', (event: KeyboardEvent) => this.inputController.keyUp(event.code));
  }

  private startNextRoom(): void {
    const room = mvpRooms[this.roomIndex];
    if (!room) return;
    const event = this.director.startRoom(room.id);
    this.roomLocked = event.locked;
    this.spawnWave(event.spawns);
  }

  private spawnWave(spawns: EnemySpawnConfig[]): void {
    spawns.forEach((spawn) => {
      for (let index = 0; index < spawn.count; index += 1) {
        const x = this.roomIndex === 0 ? 520 + index * 120 : 1320 + index * 120;
        const actor = spawn.type === 'boss'
          ? new Boss(this, 1480, 340)
          : new Enemy(this, `grunt-${this.enemyCounter += 1}`, x, 390);
        this.enemies.add(actor);
      }
    });
  }

  private performPlayerAttack(action: string, now: number): void {
    const attackConfig = playerConfig.attacks[action as keyof typeof playerConfig.attacks];
    const attack = new AttackBox({
      id: `${action}-${now}`,
      ownerId: this.player.fighterId,
      ownerFaction: 'player',
      damage: attackConfig.damage,
      knockbackX: attackConfig.knockbackX * this.player.facing,
      knockbackY: attackConfig.knockbackY,
      hitstunMs: attackConfig.hitstunMs,
      now,
    });

    const range = action.startsWith('skill') ? 126 : 82;
    const hitX = this.player.x + range * this.player.facing * 0.55;
    const hitY = this.player.y - 6;
    const flash = this.add.image(hitX, hitY, action.startsWith('skill') ? 'skill' : 'slash');
    flash.setFlipX(this.player.facing < 0);
    this.tweens.add({ targets: flash, alpha: 0, duration: 140, onComplete: () => flash.destroy() });

    this.enemies.children.each((child) => {
      if (!(child instanceof Enemy || child instanceof Boss)) return true;
      if (!Phaser.Geom.Rectangle.Overlaps(
        new Phaser.Geom.Rectangle(hitX - range / 2, hitY - 36, range, 72),
        child.getBounds(),
      )) return true;

      const result = resolveHit(attack, child.snapshot(), now);
      if (!result) return true;
      const defeated = child.takeHit(result.damage, result.knockbackX, result.knockbackY, now);
      if (defeated) this.handleEnemyDefeated();
      return true;
    });
  }

  private enemyAttack(enemy: Enemy | Boss, damage: number, now: number): void {
    const direction = this.player.x >= enemy.x ? 1 : -1;
    if (Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y) < 110) {
      this.player.takeDamage(damage, direction * 220, -120, now);
    }
  }

  private handleEnemyDefeated(): void {
    const event = this.director.enemyDefeated();
    if (!event) return;
    if (event.waveId === 'completed') {
      this.endGame(true);
      return;
    }
    this.roomLocked = event.locked;
    if (event.spawns.length > 0) {
      this.time.delayedCall(500, () => this.spawnWave(event.spawns));
      return;
    }
    this.roomIndex += 1;
    this.time.delayedCall(800, () => this.startNextRoom());
  }

  private endGame(victory: boolean): void {
    this.scene.stop('UIScene');
    this.scene.start('ResultScene', { victory });
  }
}
```

- [ ] **Step 5: Run tests and build**

Run:

```bash
npm test
npm run build
```

Expected: tests PASS and production build succeeds.

- [ ] **Step 6: Commit playable MVP**

Run:

```bash
git add src/game
git commit -m "feat: add playable Xiyou MVP"
```

## Task 5: Local Verification and Polish

**Files:**
- Modify: files touched only if verification reveals a concrete issue.

- [ ] **Step 1: Start local dev server**

Run: `npm run dev -- --port 5173`

Expected: Vite prints a local URL such as `http://127.0.0.1:5173/`.

- [ ] **Step 2: Browser smoke test**

Open the local URL and verify:

- Game canvas is visible.
- Player spawns on the left side.
- `A/D` or arrow keys move the player.
- `K` jumps.
- `J` performs combo attacks.
- `U` and `I` show skill effects and spend energy.
- `L` dashes.
- Enemies spawn and can be defeated.
- Boss spawns in the final room.
- Victory and failure screens work.

- [ ] **Step 3: Fix only verified smoke-test issues**

If a concrete issue is found, make the smallest focused fix, then rerun:

```bash
npm test
npm run build
```

Expected: PASS.

- [ ] **Step 4: Commit verification fixes**

If fixes were made, run:

```bash
git add src tests
git commit -m "fix: polish MVP smoke test issues"
```

If no fixes were needed, do not create an empty commit.

## Self-Review

- Spec coverage: The plan covers the Phaser web stack, keyboard input, player actions, DamageSystem, LevelDirector, temporary assets, UI, result scene, one wave room, one boss room, and test strategy.
- Scope control: Equipment, backpack, skill tree, mobile controls, hand controller support, networking, and multi-character selection are excluded.
- Placeholder scan: No TBD/TODO/FIXME placeholders are used.
- Type consistency: `ActionIntent`, `FighterSnapshot`, `AttackBox`, `LevelDirector`, actor methods, and scene imports use consistent names across tasks.
