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
    super(scene, x, y, 'enemy-grunt');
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
    const body = this.body as Phaser.Physics.Arcade.Body | null;

    return {
      id: this.fighterId,
      faction: 'enemy',
      hp: this.hp,
      maxHp: gruntConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !body?.blocked.down,
    };
  }
}
