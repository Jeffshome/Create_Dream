# Pixel Assets And Double Jump Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace rough geometric visuals with pixel-style assets/templates, make ranged attacks horizontal toward the player, and add double jump.

**Architecture:** Use a small asset abstraction so `PreloadScene` can prefer external pixel assets when present and fall back to generated pixel templates. Keep jump counting in pure logic plus `Player`, and keep projectile direction deterministic and testable.

**Tech Stack:** TypeScript, Phaser 3, Vite, Vitest.

---

## File Structure

- Create `public/assets/credits.md`: records asset source/license.
- Create `src/game/assets/AssetLoader.ts`: checks for external asset preference and calls texture fallback.
- Modify `src/game/assets/TextureFactory.ts`: replace rounded geometry with pixel-style templates.
- Create `src/game/actors/JumpState.ts`: pure double-jump counter.
- Modify `src/game/actors/Player.ts`: consume `JumpState`.
- Modify `src/game/scenes/PreloadScene.ts`: use `AssetLoader`.
- Modify `src/game/scenes/GameScene.ts`: horizontal projectiles and repaired Chinese strings.
- Modify `src/game/combat/Projectile.ts`: helper for horizontal velocity.
- Add `tests/actors/JumpState.test.ts`.
- Update `tests/combat/Projectile.test.ts`.

## Tasks

- [ ] Add `public/assets/credits.md` with Kenney/OpenGameArt CC0 source references and fallback note.
- [ ] Add `JumpState` tests for reset, first jump, second jump, and third jump rejection.
- [ ] Implement `JumpState` and integrate it in `Player`.
- [ ] Add projectile horizontal velocity helper and tests.
- [ ] Update `GameScene.spawnProjectile` to set `velocityY = 0`.
- [ ] Add `AssetLoader` and route `PreloadScene` through it.
- [ ] Rework `TextureFactory` generated art to pixel templates: no circles/triangles as primary visual language for characters or skills.
- [ ] Fix any remaining mojibake in game-facing source strings.
- [ ] Run `npm.cmd test`.
- [ ] Run `npm.cmd run build`.
- [ ] Smoke-check dev server with HTTP request.
- [ ] Commit changes.

## Self-Review

- Spec coverage: Covers online-template strategy via credits, fallback pixel templates, horizontal projectile correction, double jump, tests, and verification.
- Scope control: Does not attempt a full formal animation pipeline or a third skill key.
- Placeholder scan: No placeholders.
- Type consistency: `JumpState`, `AssetLoader`, `ProjectileModel`, and existing scene/actor names match planned files.
