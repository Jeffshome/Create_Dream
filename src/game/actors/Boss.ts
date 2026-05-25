import Phaser from 'phaser';
import { bossConfig } from '../data/enemyConfig';
import type { FighterSnapshot } from '../types';

export type BossAttack = 'swipe' | 'dash' | 'quake';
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

  updateAgainst(playerX: number, now: number): BossAttack | null {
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
    const body = this.body as Phaser.Physics.Arcade.Body | null;

    return {
      id: this.fighterId,
      faction: 'enemy',
      hp: this.hp,
      maxHp: bossConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !body?.blocked.down,
    };
  }
}
