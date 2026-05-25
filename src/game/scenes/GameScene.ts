import Phaser from 'phaser';
import { Boss, type BossAttack } from '../actors/Boss';
import { Enemy } from '../actors/Enemy';
import { Player } from '../actors/Player';
import { RangedEnemy } from '../actors/RangedEnemy';
import { AttackBox } from '../combat/AttackBox';
import { ProjectileModel } from '../combat/Projectile';
import { resolveHit } from '../combat/DamageSystem';
import { bossConfig, gruntConfig, rangedConfig } from '../data/enemyConfig';
import { playerConfig } from '../data/playerConfig';
import type { SkillDefinition } from '../data/skillConfig';
import { InputController } from '../input/InputController';
import { LevelDirector } from '../levels/LevelDirector';
import { mvpRooms, type EnemySpawnConfig } from '../levels/waveConfigs';
import { GAME_HEIGHT } from '../config';

type EnemyActor = Enemy | RangedEnemy | Boss;

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private ground!: Phaser.Physics.Arcade.StaticGroup;
  private enemies!: Phaser.Physics.Arcade.Group;
  private projectiles!: Phaser.Physics.Arcade.Group;
  private inputController = new InputController();
  private director = new LevelDirector(mvpRooms);
  private roomIndex = 0;
  private roomLocked = false;
  private enemyCounter = 0;
  private ending = false;

  constructor() {
    super('GameScene');
  }

  create(): void {
    this.inputController = new InputController();
    this.director = new LevelDirector(mvpRooms);
    this.roomIndex = 0;
    this.roomLocked = false;
    this.enemyCounter = 0;
    this.ending = false;

    this.scene.launch('UIScene');
    this.createWorld();
    this.player = new Player(this, 110, 370);
    this.enemies = this.physics.add.group({ runChildUpdate: false });
    this.projectiles = this.physics.add.group({ runChildUpdate: false });
    this.physics.add.collider(this.player, this.ground);
    this.physics.add.collider(this.enemies, this.ground);
    this.physics.world.setBounds(0, 0, 2200, GAME_HEIGHT);
    this.cameras.main.setBounds(0, 0, 2200, GAME_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.bindKeyboard();
    this.startNextRoom();
  }

  update(time: number, delta: number): void {
    if (this.ending) return;

    const action = this.player.updateFromIntent(this.inputController.getIntent(), time, delta);
    this.player.setFlipX(this.player.facing < 0);
    if (action && action.damage > 0) this.performPlayerAttack(action, time);
    if (action?.id === 'dash') this.spawnEffect('effect-afterimage', this.player.x, this.player.y, this.player.facing, 180);

    this.enemies.children.each((child) => {
      if (child instanceof Enemy) {
        if (child.updateAgainst(this.player.x, time)) this.enemyAttack(child, gruntConfig.damage, 'slash', time);
      }
      if (child instanceof RangedEnemy) {
        if (child.updateAgainst(this.player.x, time)) this.spawnProjectile(child, time);
      }
      if (child instanceof Boss) {
        const attack = child.updateAgainst(this.player.x, time);
        if (attack) this.enemyAttack(child, bossConfig.damage + (attack === 'quake' ? 8 : 0), attack, time);
      }
      return true;
    });

    if (this.roomLocked) {
      const minX = this.roomIndex === 1 ? 900 : 0;
      const maxX = this.roomIndex === 1 ? 1980 : 860;
      this.player.x = Phaser.Math.Clamp(this.player.x, minX + 40, maxX - 40);
    }

    this.updateProjectiles(time);
    this.game.events.emit('hud:update', {
      hp: this.player.hp,
      maxHp: playerConfig.maxHp,
      energy: this.player.energy,
      maxEnergy: playerConfig.maxEnergy,
      roomText: this.roomLocked ? '战斗中' : '前进',
      skills: this.player.getSkillHud(time),
    });

    if (this.player.hp <= 0) this.endGame(false);
  }

  private createWorld(): void {
    this.add.rectangle(0, 0, 2200, GAME_HEIGHT, 0x83c7ef).setOrigin(0);
    this.add.rectangle(0, 300, 2200, 80, 0xbde887).setOrigin(0);
    this.add.rectangle(0, 360, 2200, 160, 0x77a84c).setOrigin(0);
    this.add.rectangle(0, 430, 2200, 110, 0x4e753b).setOrigin(0);
    this.add.rectangle(640, 250, 120, 120, 0xd8a14a).setOrigin(0.5);
    this.add.rectangle(1480, 245, 180, 150, 0x5b4b73).setOrigin(0.5);
    this.add.text(120, 120, '山门试炼', { fontSize: '36px', color: '#fff7d1', fontStyle: 'bold' });
    this.add.text(1020, 120, '妖王庭院', { fontSize: '36px', color: '#fff7d1', fontStyle: 'bold' });
    this.add.text(120, 165, 'J 攻击  K 跳跃  U/I 技能  L 闪避', { fontSize: '18px', color: '#263821' });

    this.ground = this.physics.add.staticGroup();
    this.ground.add(this.add.rectangle(1100, 502, 2200, 76, 0x304529));
  }

  private bindKeyboard(): void {
    this.input.keyboard?.on('keydown', (event: KeyboardEvent) => this.inputController.keyDown(event.code));
    this.input.keyboard?.on('keyup', (event: KeyboardEvent) => this.inputController.keyUp(event.code));
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.removeAllListeners('keydown');
      this.input.keyboard?.removeAllListeners('keyup');
    });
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
        this.enemies.add(this.createEnemyActor(spawn, x));
      }
    });
  }

  private createEnemyActor(spawn: EnemySpawnConfig, x: number): EnemyActor {
    if (spawn.type === 'boss') return new Boss(this, 1480, 340);
    if (spawn.type === 'ranged') return new RangedEnemy(this, `ranged-${this.enemyCounter += 1}`, x, 390);
    return new Enemy(this, `grunt-${this.enemyCounter += 1}`, x, 390);
  }

  private performPlayerAttack(skill: SkillDefinition, now: number): void {
    const attack = new AttackBox({
      id: `${skill.id}-${now}`,
      ownerId: this.player.fighterId,
      ownerFaction: 'player',
      damage: skill.damage,
      knockbackX: skill.knockbackX * this.player.facing,
      knockbackY: skill.knockbackY,
      hitstunMs: 220,
      now,
    });

    const hitX = this.player.x + skill.hitboxOffsetX * this.player.facing;
    const hitY = this.player.y + skill.hitboxOffsetY;
    this.spawnEffect(skill.effectKey, hitX, hitY, this.player.facing, skill.id === 'skill2' ? 220 : 150);

    this.enemies.children.each((child) => {
      if (!(child instanceof Enemy || child instanceof RangedEnemy || child instanceof Boss)) return true;
      if (!this.overlapsAttack(hitX, hitY, skill.hitboxWidth, skill.hitboxHeight, child)) return true;

      const result = resolveHit(attack, child.snapshot(), now);
      if (!result) return true;
      const defeated = child.takeHit(result.damage, result.knockbackX, result.knockbackY, now);
      this.spawnEffect('effect-hit', child.x, child.y - 20, 1, 120);
      child.setTintFill(0xffffff);
      this.time.delayedCall(80, () => child.clearTint());
      if (defeated) this.handleEnemyDefeated();
      return true;
    });
  }

  private overlapsAttack(hitX: number, hitY: number, width: number, height: number, target: EnemyActor): boolean {
    return Phaser.Geom.Rectangle.Overlaps(
      new Phaser.Geom.Rectangle(hitX - width / 2, hitY - height / 2, width, height),
      target.getBounds(),
    );
  }

  private enemyAttack(enemy: EnemyActor, damage: number, attack: BossAttack | 'slash', now: number): void {
    const direction = this.player.x >= enemy.x ? 1 : -1;
    const texture = attack === 'quake' ? 'effect-quake' : attack === 'dash' ? 'effect-dash-slash' : 'effect-slash-wide';
    if (attack === 'quake') this.spawnEffect('effect-warning', enemy.x, enemy.y + 38, direction, 250);
    this.spawnEffect(texture, enemy.x + direction * 54, enemy.y, direction, 180);

    if (Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y) < 118) {
      this.player.takeDamage(damage, direction * 220, -120, now);
      this.player.setTintFill(0xffdddd);
      this.time.delayedCall(80, () => this.player.clearTint());
    }
  }

  private spawnProjectile(enemy: RangedEnemy, now: number): void {
    const direction = this.player.x >= enemy.x ? 1 : -1;
    const model = new ProjectileModel({
      id: `orb-${now}-${enemy.fighterId}`,
      ownerFaction: 'enemy',
      damage: rangedConfig.damage,
      knockbackX: direction * 170,
      knockbackY: -80,
      speed: rangedConfig.shotSpeed,
      lifetimeMs: rangedConfig.projectileLifetimeMs,
      createdAt: now,
    });
    const projectile = this.physics.add.sprite(enemy.x + direction * 30, enemy.y - 16, 'projectile-orb');
    projectile.setData('model', model);
    const velocity = model.horizontalVelocity(direction);
    projectile.setVelocity(velocity.x, velocity.y);
    this.projectiles.add(projectile);
    this.spawnEffect('effect-warning', enemy.x + direction * 48, enemy.y - 8, direction, 120);
  }

  private updateProjectiles(now: number): void {
    this.projectiles.children.each((child) => {
      if (!(child instanceof Phaser.Physics.Arcade.Sprite)) return true;
      const model = child.getData('model') as ProjectileModel | undefined;
      if (!model || model.isExpired(now)) {
        this.destroyProjectile(child);
        return true;
      }
      if (model.canHit('player', now) && Phaser.Geom.Rectangle.Overlaps(child.getBounds(), this.player.getBounds())) {
        const direction = this.player.x >= child.x ? 1 : -1;
        this.player.takeDamage(model.damage, direction * Math.abs(model.knockbackX), model.knockbackY, now);
        model.consume();
        this.destroyProjectile(child);
      }
      return true;
    });
  }

  private destroyProjectile(projectile: Phaser.Physics.Arcade.Sprite): void {
    this.spawnEffect('effect-hit', projectile.x, projectile.y, 1, 100);
    projectile.destroy();
  }

  private spawnEffect(key: string, x: number, y: number, facing: 1 | -1, duration: number): void {
    const effect = this.add.image(x, y, key);
    effect.setFlipX(facing < 0);
    this.tweens.add({
      targets: effect,
      alpha: 0,
      scaleX: effect.scaleX * 1.2,
      scaleY: effect.scaleY * 1.08,
      duration,
      onComplete: () => effect.destroy(),
    });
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
    if (this.ending) return;
    this.ending = true;
    this.scene.stop('UIScene');
    this.scene.start('ResultScene', { victory });
  }
}
