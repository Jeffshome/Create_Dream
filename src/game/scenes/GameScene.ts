import Phaser from 'phaser';
import { Boss, type BossAttack } from '../actors/Boss';
import { Enemy } from '../actors/Enemy';
import { Player } from '../actors/Player';
import { AttackBox } from '../combat/AttackBox';
import { resolveHit } from '../combat/DamageSystem';
import { bossConfig, gruntConfig } from '../data/enemyConfig';
import { playerConfig, type PlayerAttackKey } from '../data/playerConfig';
import { InputController } from '../input/InputController';
import { LevelDirector } from '../levels/LevelDirector';
import { mvpRooms, type EnemySpawnConfig } from '../levels/waveConfigs';
import { GAME_HEIGHT } from '../config';

type EnemyActor = Enemy | Boss;

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private ground!: Phaser.Physics.Arcade.StaticGroup;
  private enemies!: Phaser.Physics.Arcade.Group;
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
    this.physics.add.collider(this.player, this.ground);
    this.physics.add.collider(this.enemies, this.ground);
    this.physics.world.setBounds(0, 0, 2200, GAME_HEIGHT);
    this.cameras.main.setBounds(0, 0, 2200, GAME_HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.bindKeyboard();
    this.startNextRoom();
  }

  update(time: number): void {
    if (this.ending) return;

    const action = this.player.updateFromIntent(this.inputController.getIntent(), time);
    this.player.setFlipX(this.player.facing < 0);
    if (action) this.performPlayerAttack(action, time);

    this.enemies.children.each((child) => {
      if (child instanceof Enemy) {
        if (child.updateAgainst(this.player.x, time)) this.enemyAttack(child, gruntConfig.damage, 'slash', time);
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
        const actor = spawn.type === 'boss'
          ? new Boss(this, 1480, 340)
          : new Enemy(this, `grunt-${this.enemyCounter += 1}`, x, 390);
        this.enemies.add(actor);
      }
    });
  }

  private performPlayerAttack(action: PlayerAttackKey, now: number): void {
    const attackConfig = playerConfig.attacks[action];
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
    this.tweens.add({ targets: flash, alpha: 0, scaleX: 1.25, duration: 140, onComplete: () => flash.destroy() });

    this.enemies.children.each((child) => {
      if (!(child instanceof Enemy || child instanceof Boss)) return true;
      if (!this.overlapsAttack(hitX, hitY, range, child)) return true;

      const result = resolveHit(attack, child.snapshot(), now);
      if (!result) return true;
      const defeated = child.takeHit(result.damage, result.knockbackX, result.knockbackY, now);
      child.setTintFill(0xffffff);
      this.time.delayedCall(80, () => child.clearTint());
      if (defeated) this.handleEnemyDefeated();
      return true;
    });
  }

  private overlapsAttack(hitX: number, hitY: number, range: number, target: EnemyActor): boolean {
    return Phaser.Geom.Rectangle.Overlaps(
      new Phaser.Geom.Rectangle(hitX - range / 2, hitY - 36, range, 72),
      target.getBounds(),
    );
  }

  private enemyAttack(enemy: EnemyActor, damage: number, attack: BossAttack | 'slash', now: number): void {
    const direction = this.player.x >= enemy.x ? 1 : -1;
    const texture = attack === 'quake' ? 'quake' : 'slash';
    const effect = this.add.image(enemy.x + direction * 46, enemy.y, texture);
    effect.setFlipX(direction < 0);
    effect.setTint(attack === 'quake' ? 0xff7b7b : 0xffffff);
    this.tweens.add({ targets: effect, alpha: 0, duration: 180, onComplete: () => effect.destroy() });

    if (Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y) < 118) {
      this.player.takeDamage(damage, direction * 220, -120, now);
      this.player.setTintFill(0xffdddd);
      this.time.delayedCall(80, () => this.player.clearTint());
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
    if (this.ending) return;
    this.ending = true;
    this.scene.stop('UIScene');
    this.scene.start('ResultScene', { victory });
  }
}
