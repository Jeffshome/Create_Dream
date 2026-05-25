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
    this.add.rectangle(20, 18, 280, 62, 0x15161a, 0.82).setOrigin(0);
    this.add.text(30, 24, '悟空试炼', { fontSize: '16px', color: '#f7f1df' });
    this.add.rectangle(30, 48, 220, 12, 0x451719).setOrigin(0);
    this.hpBar = this.add.rectangle(30, 48, 220, 12, 0xd94444).setOrigin(0);
    this.add.rectangle(30, 66, 180, 9, 0x12324f).setOrigin(0);
    this.energyBar = this.add.rectangle(30, 66, 180, 9, 0x39a5e8).setOrigin(0);
    this.roomLabel = this.add.text(700, 24, '山门试炼', { fontSize: '16px', color: '#f7f1df' });

    this.game.events.on('hud:update', this.updateHud, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off('hud:update', this.updateHud, this);
    });
  }

  private updateHud(update: HudUpdate): void {
    this.hpBar.width = 220 * Phaser.Math.Clamp(update.hp / update.maxHp, 0, 1);
    this.energyBar.width = 180 * Phaser.Math.Clamp(update.energy / update.maxEnergy, 0, 1);
    this.roomLabel.setText(update.roomText);
  }
}
