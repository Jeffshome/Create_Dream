import Phaser from 'phaser';
import { rangedConfig } from '../data/enemyConfig';
import type { FighterSnapshot } from '../types';

export type RangedEnemyState = 'idle' | 'keep-distance' | 'retreat' | 'shoot' | 'hurt' | 'dead';

export class RangedEnemy extends Phaser.Physics.Arcade.Sprite {
  readonly fighterId: string;
  hp = rangedConfig.maxHp;
  invulnerableUntil = 0;
  state: RangedEnemyState = 'idle';
  lastShotAt = 0;

  constructor(scene: Phaser.Scene, id: string, x: number, y: number) {
    super(scene, x, y, 'enemy-ranged');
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
    const absDistance = Math.abs(distance);
    this.setFlipX(distance < 0);

    if (absDistance < rangedConfig.minDistance) {
      this.state = 'retreat';
      this.setVelocityX(-Math.sign(distance || 1) * rangedConfig.moveSpeed);
      return false;
    }

    if (absDistance > rangedConfig.maxDistance) {
      this.state = 'keep-distance';
      this.setVelocityX(Math.sign(distance) * rangedConfig.moveSpeed * 0.7);
      return false;
    }

    this.setVelocityX(0);
    if (now - this.lastShotAt >= rangedConfig.shotCooldownMs) {
      this.state = 'shoot';
      this.lastShotAt = now;
      return true;
    }

    this.state = 'idle';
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
    const body = this.body as Phaser.Physics.Arcade.Body | null;

    return {
      id: this.fighterId,
      faction: 'enemy',
      hp: this.hp,
      maxHp: rangedConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !body?.blocked.down,
    };
  }
}
