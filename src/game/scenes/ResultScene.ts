import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config';

export class ResultScene extends Phaser.Scene {
  constructor() {
    super('ResultScene');
  }

  create(data: { victory?: boolean }): void {
    const victory = data.victory === true;

    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x15161a).setOrigin(0);
    this.add.text(GAME_WIDTH / 2, 210, victory ? '通关成功' : '挑战失败', {
      fontSize: '48px',
      color: victory ? '#ffd24a' : '#ff7b7b',
      fontStyle: 'bold',
    }).setOrigin(0.5);
    this.add.text(GAME_WIDTH / 2, 290, '按 Enter 重新开始', {
      fontSize: '22px',
      color: '#f7f1df',
    }).setOrigin(0.5);

    this.input.keyboard?.once('keydown-ENTER', () => {
      this.scene.start('GameScene');
    });
  }
}
