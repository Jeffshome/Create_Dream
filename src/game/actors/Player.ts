import Phaser from 'phaser';
import { JumpState } from './JumpState';
import { SkillSystem } from '../combat/SkillSystem';
import { playerConfig } from '../data/playerConfig';
import type { SkillDefinition, SkillId } from '../data/skillConfig';
import type { ActionIntent, FighterSnapshot } from '../types';

export type PlayerState = 'idle' | 'run' | 'jump' | 'fall' | 'attack' | 'skill' | 'dash' | 'hurt' | 'dead';

export class Player extends Phaser.Physics.Arcade.Sprite {
  readonly fighterId = 'player';
  hp = playerConfig.maxHp;
  energy = playerConfig.maxEnergy;
  invulnerableUntil = 0;
  state: PlayerState = 'idle';
  facing: 1 | -1 = 1;
  readonly skills = new SkillSystem(playerConfig.maxEnergy, playerConfig.maxEnergy, 0.08);
  private readonly jumpState = new JumpState(2);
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

  updateFromIntent(intent: ActionIntent, now: number, deltaMs: number): SkillDefinition | null {
    const body = this.body as Phaser.Physics.Arcade.Body | null;
    this.skills.regen(deltaMs);
    this.energy = this.skills.currentEnergy;
    if (body?.blocked.down) this.jumpState.landed();

    if (this.hp <= 0) {
      this.state = 'dead';
      this.setVelocityX(0);
      return null;
    }

    if (now < this.actionLockedUntil && this.state !== 'dash') return null;
    if (intent.moveX !== 0) this.facing = intent.moveX;

    if (intent.dashPressed && now >= this.invulnerableUntil) {
      const outcome = this.skills.useSkill('dash', now);
      if (!outcome.ok) return null;
      this.state = 'dash';
      this.invulnerableUntil = now + outcome.skill.invulnerableMs;
      this.actionLockedUntil = now + outcome.skill.lockMs;
      this.setVelocityX(outcome.skill.movementX * this.facing);
      return outcome.skill;
    }

    if (this.jumpState.tryJump(intent.jumpPressed)) {
      this.setVelocityY(-playerConfig.jumpSpeed);
    }

    const requestedSkill = this.resolveRequestedSkill(intent, now);
    if (requestedSkill) {
      const outcome = this.skills.useSkill(requestedSkill, now);
      if (outcome.ok) {
        this.energy = outcome.nextEnergy;
        this.state = requestedSkill.startsWith('attack') ? 'attack' : 'skill';
        this.actionLockedUntil = now + outcome.skill.lockMs;
        if (outcome.skill.movementX !== 0) this.setVelocityX(outcome.skill.movementX * this.facing);
        if (outcome.skill.invulnerableMs > 0) this.invulnerableUntil = now + outcome.skill.invulnerableMs;
        return outcome.skill;
      }
    }

    this.setVelocityX(intent.moveX * playerConfig.moveSpeed);
    if (!body?.blocked.down) this.state = body && body.velocity.y < 0 ? 'jump' : 'fall';
    else this.state = intent.moveX === 0 ? 'idle' : 'run';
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

  getSkillHud(now: number): {
    skill1: { ready: boolean; cooldownRemaining: number; hasEnergy: boolean };
    skill2: { ready: boolean; cooldownRemaining: number; hasEnergy: boolean };
  } {
    return {
      skill1: this.skills.getStatus('skill1', now),
      skill2: this.skills.getStatus('skill2', now),
    };
  }

  private resolveRequestedSkill(intent: ActionIntent, now: number): SkillId | null {
    if (intent.skill1Pressed) return 'skill1';
    if (intent.skill2Pressed) return 'skill2';
    if (!intent.attackPressed || now - this.lastAttackAt <= 120) return null;

    this.comboStep = this.comboStep >= 3 || now - this.lastAttackAt > 640 ? 1 : this.comboStep + 1;
    this.lastAttackAt = now;
    return `attack${this.comboStep}` as SkillId;
  }
}
