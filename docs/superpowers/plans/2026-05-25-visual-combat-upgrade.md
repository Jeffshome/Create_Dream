# Visual Combat Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the existing Phaser demo with recognizable generated character art, a reusable skill system, ranged enemies, projectiles, clearer skill feedback, and fixed Chinese UI text.

**Architecture:** Keep the existing Phaser scenes and actors, but move generated textures into `TextureFactory`, skill cooldown/energy rules into `SkillSystem`, projectile behavior into `Projectile`, and ranged enemy behavior into `RangedEnemy`. Preserve pure logic tests for combat-facing rules and keep `GameScene` as orchestration.

**Tech Stack:** TypeScript, Phaser 3, Vite, Vitest, jsdom.

---

## File Structure

- Create `src/game/assets/TextureFactory.ts`: generated cartoon textures and effect textures.
- Create `src/game/data/skillConfig.ts`: player skill definitions.
- Create `src/game/combat/SkillSystem.ts`: cooldown, energy, skill execution results.
- Create `src/game/combat/Projectile.ts`: projectile model and lifecycle helpers.
- Create `src/game/actors/RangedEnemy.ts`: ranged enemy actor behavior.
- Modify `src/game/actors/Player.ts`: consume `SkillSystem` instead of hard-coded skill rules.
- Modify `src/game/scenes/PreloadScene.ts`: call `TextureFactory`.
- Modify `src/game/scenes/GameScene.ts`: spawn ranged enemies, run projectiles, use skill execution data, fix Chinese text.
- Modify `src/game/scenes/UIScene.ts`: show skill cooldown and energy availability.
- Modify `src/game/actors/Enemy.ts` and `src/game/actors/Boss.ts`: use renamed textures and clearer attack feedback.
- Modify `src/game/levels/waveConfigs.ts`: support `ranged` enemy waves.
- Add tests in `tests/combat/SkillSystem.test.ts`, `tests/combat/Projectile.test.ts`, and update `tests/levels/LevelDirector.test.ts`.

## Task 1: Skill System

- [ ] Add `skillConfig` with `attack1`, `attack2`, `attack3`, `skill1`, `skill2`, and `dash`.
- [ ] Add `SkillSystem` with `canUse`, `useSkill`, `getCooldownRemaining`, and energy accounting.
- [ ] Add tests for successful skill use, cooldown rejection, energy rejection, and cooldown recovery.
- [ ] Update `Player` to ask `SkillSystem` for attacks and expose skill status for HUD.

## Task 2: Ranged Enemy and Projectiles

- [ ] Extend `EnemyType` to include `ranged`.
- [ ] Add `Projectile` with faction, damage, velocity, lifetime, expiration, and consume-on-hit behavior.
- [ ] Add projectile tests for lifetime and hit consumption.
- [ ] Add `RangedEnemy` that keeps distance, backs away when close, and requests projectile shots.
- [ ] Update wave config so the second wave mixes melee and ranged enemies.

## Task 3: Generated Visual Upgrade

- [ ] Add `TextureFactory` with generated textures for player, grunt, ranged enemy, boss, slash, dash, uppercut, projectile, hit burst, quake, and warning.
- [ ] Replace `PreloadScene` rectangle generation with `TextureFactory.createAll`.
- [ ] Update actors to use semantic texture keys.
- [ ] Add richer hit, dash, skill, projectile, and boss warning effects in `GameScene`.

## Task 4: Scene Integration and UI

- [ ] Update `GameScene` to use skill execution results for hitbox size, effect key, movement, and action lock.
- [ ] Track projectile group and handle projectile-player hits.
- [ ] Wire ranged enemy shooting callbacks into `GameScene`.
- [ ] Fix all mojibake Chinese text in `GameScene`, `UIScene`, `ResultScene`, and `index.html`.
- [ ] Update `UIScene` to display skill 1 and skill 2 readiness/cooldown.

## Task 5: Verification

- [ ] Run `npm.cmd test`.
- [ ] Run `npm.cmd run build`.
- [ ] Smoke-check local dev server with `npm.cmd run dev -- --port 5173` and HTTP requests.
- [ ] Commit the implementation.

## Self-Review

- Spec coverage: Covers generated visual identities, skill system, ranged enemy, projectile, UI cooldown state, Boss feedback, Chinese text repair, tests, and build verification.
- Scope control: Does not add a third active skill, formal asset pipeline, equipment, growth, extra levels, mobile controls, or networking.
- Placeholder scan: No implementation placeholders are left in this plan.
- Type consistency: Skill ids, enemy types, projectile model names, and actor integration names match the planned files.
