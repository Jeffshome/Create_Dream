import Phaser from 'phaser';

export interface HudUpdate {
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  roomText: string;
  skills: {
    skill1: { ready: boolean; cooldownRemaining: number; hasEnergy: boolean };
    skill2: { ready: boolean; cooldownRemaining: number; hasEnergy: boolean };
  };
}

export class UIScene extends Phaser.Scene {
  private hpBar!: Phaser.GameObjects.Rectangle;
  private energyBar!: Phaser.GameObjects.Rectangle;
  private roomLabel!: Phaser.GameObjects.Text;
  private skill1Box!: Phaser.GameObjects.Rectangle;
  private skill2Box!: Phaser.GameObjects.Rectangle;
  private skill1Text!: Phaser.GameObjects.Text;
  private skill2Text!: Phaser.GameObjects.Text;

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
    this.skill1Box = this.add.rectangle(700, 52, 72, 34, 0x184767, 0.9).setOrigin(0);
    this.skill2Box = this.add.rectangle(782, 52, 72, 34, 0x4c2470, 0.9).setOrigin(0);
    this.skill1Text = this.add.text(710, 60, 'U 横扫', { fontSize: '14px', color: '#ffffff' });
    this.skill2Text = this.add.text(792, 60, 'I 上挑', { fontSize: '14px', color: '#ffffff' });

    this.game.events.on('hud:update', this.updateHud, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off('hud:update', this.updateHud, this);
    });
  }

  private updateHud(update: HudUpdate): void {
    this.hpBar.width = 220 * Phaser.Math.Clamp(update.hp / update.maxHp, 0, 1);
    this.energyBar.width = 180 * Phaser.Math.Clamp(update.energy / update.maxEnergy, 0, 1);
    this.roomLabel.setText(update.roomText);
    this.updateSkillBox(this.skill1Box, this.skill1Text, 'U 横扫', update.skills.skill1);
    this.updateSkillBox(this.skill2Box, this.skill2Text, 'I 上挑', update.skills.skill2);
  }

  private updateSkillBox(
    box: Phaser.GameObjects.Rectangle,
    text: Phaser.GameObjects.Text,
    label: string,
    status: { ready: boolean; cooldownRemaining: number; hasEnergy: boolean },
  ): void {
    box.setAlpha(status.ready ? 0.95 : 0.45);
    if (!status.hasEnergy) {
      text.setText(`${label}\n气力`);
      return;
    }
    if (status.cooldownRemaining > 0) {
      text.setText(`${label}\n${Math.ceil(status.cooldownRemaining / 1000)}s`);
      return;
    }
    text.setText(label);
  }
}
