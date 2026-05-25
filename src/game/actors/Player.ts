import Phaser from 'phaser';
import { playerConfig, type PlayerAttackKey } from '../data/playerConfig';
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

  updateFromIntent(intent: ActionIntent, now: number): PlayerAttackKey | null {
    const body = this.body as Phaser.Physics.Arcade.Body | null;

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

    if (intent.jumpPressed && body?.blocked.down) {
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
      const key = `attack${this.comboStep}` as PlayerAttackKey;
      this.actionLockedUntil = now + playerConfig.attacks[key].cooldownMs;
      return key;
    }

    this.setVelocityX(intent.moveX * playerConfig.moveSpeed);
    if (!body?.blocked.down) this.state = body && body.velocity.y < 0 ? 'jump' : 'fall';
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
    const body = this.body as Phaser.Physics.Arcade.Body | null;

    return {
      id: this.fighterId,
      faction: 'player',
      hp: this.hp,
      maxHp: playerConfig.maxHp,
      invulnerableUntil: this.invulnerableUntil,
      x: this.x,
      y: this.y,
      airborne: !body?.blocked.down,
    };
  }
}
