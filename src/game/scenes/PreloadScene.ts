import Phaser from 'phaser';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  create(): void {
    this.createRectTexture('player', 48, 78, 0xf1b33a, 0x35230f);
    this.createRectTexture('grunt', 42, 54, 0x75a64a, 0x253019);
    this.createRectTexture('boss', 84, 118, 0x8a55bd, 0x39214e);
    this.createRectTexture('slash', 90, 28, 0xffd24a, 0x7a4319);
    this.createRectTexture('skill', 116, 44, 0x67c1ff, 0x184767);
    this.createRectTexture('quake', 150, 30, 0xd94444, 0x641f1f);
    this.scene.start('GameScene');
  }

  private createRectTexture(key: string, width: number, height: number, fill: number, stroke: number): void {
    const graphics = this.make.graphics({ x: 0, y: 0 }, false);
    graphics.fillStyle(fill, 1);
    graphics.fillRoundedRect(2, 2, width - 4, height - 4, 10);
    graphics.lineStyle(4, stroke, 1);
    graphics.strokeRoundedRect(2, 2, width - 4, height - 4, 10);
    graphics.generateTexture(key, width, height);
    graphics.destroy();
  }
}
