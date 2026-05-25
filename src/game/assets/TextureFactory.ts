import Phaser from 'phaser';

export class TextureFactory {
  static createAll(scene: Phaser.Scene): void {
    this.createPlayer(scene);
    this.createGrunt(scene);
    this.createRanged(scene);
    this.createBoss(scene);
    this.createSlash(scene, 'effect-slash', 96, 34, 0xffd24a, 0x7a4319);
    this.createSlash(scene, 'effect-slash-wide', 116, 40, 0xffe07a, 0x7a4319);
    this.createSlash(scene, 'effect-dash-slash', 156, 46, 0x67c1ff, 0x184767);
    this.createUppercut(scene);
    this.createAfterimage(scene);
    this.createOrb(scene);
    this.createHitBurst(scene);
    this.createQuake(scene);
    this.createWarning(scene);
  }

  private static createPlayer(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.lineStyle(4, 0x35230f, 1);
    g.fillStyle(0xf1b33a, 1);
    g.fillRoundedRect(18, 28, 34, 42, 10);
    g.fillStyle(0xf6d08b, 1);
    g.fillCircle(35, 21, 16);
    g.fillStyle(0xd94444, 1);
    g.fillRoundedRect(18, 40, 34, 10, 4);
    g.fillStyle(0x3a2412, 1);
    g.fillRect(6, 46, 58, 7);
    g.fillStyle(0xffdf5d, 1);
    g.fillRect(20, 10, 30, 5);
    g.fillStyle(0x20140c, 1);
    g.fillCircle(29, 20, 2);
    g.fillCircle(41, 20, 2);
    g.strokeRoundedRect(18, 28, 34, 42, 10);
    g.strokeCircle(35, 21, 16);
    g.generateTexture('player', 70, 80);
    g.destroy();
  }

  private static createGrunt(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.lineStyle(4, 0x253019, 1);
    g.fillStyle(0x75a64a, 1);
    g.fillRoundedRect(10, 20, 42, 42, 12);
    g.fillStyle(0xa6c96d, 1);
    g.fillCircle(31, 18, 16);
    g.fillStyle(0x3d4c24, 1);
    g.fillTriangle(18, 8, 24, 0, 27, 13);
    g.fillTriangle(44, 8, 38, 0, 35, 13);
    g.fillStyle(0x1c220f, 1);
    g.fillCircle(25, 17, 2);
    g.fillCircle(37, 17, 2);
    g.strokeRoundedRect(10, 20, 42, 42, 12);
    g.strokeCircle(31, 18, 16);
    g.generateTexture('enemy-grunt', 62, 66);
    g.destroy();
  }

  private static createRanged(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.lineStyle(4, 0x193b46, 1);
    g.fillStyle(0x4fb4c8, 1);
    g.fillRoundedRect(15, 24, 32, 42, 12);
    g.fillStyle(0x9be3e8, 1);
    g.fillCircle(31, 18, 14);
    g.fillStyle(0x6b3f18, 1);
    g.fillRoundedRect(48, 18, 8, 48, 4);
    g.fillStyle(0xf3cf5a, 1);
    g.fillCircle(52, 16, 7);
    g.fillStyle(0x11252b, 1);
    g.fillCircle(27, 17, 2);
    g.fillCircle(36, 17, 2);
    g.strokeRoundedRect(15, 24, 32, 42, 12);
    g.strokeCircle(31, 18, 14);
    g.generateTexture('enemy-ranged', 64, 70);
    g.destroy();
  }

  private static createBoss(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.lineStyle(5, 0x251733, 1);
    g.fillStyle(0x8a55bd, 1);
    g.fillRoundedRect(20, 40, 82, 82, 20);
    g.fillStyle(0x6e3c9a, 1);
    g.fillRoundedRect(6, 48, 28, 34, 10);
    g.fillRoundedRect(88, 48, 28, 34, 10);
    g.fillStyle(0xc07cff, 1);
    g.fillCircle(61, 28, 28);
    g.fillStyle(0xd94444, 1);
    g.fillTriangle(36, 10, 48, 0, 51, 27);
    g.fillTriangle(86, 10, 74, 0, 71, 27);
    g.fillStyle(0xffdf5d, 1);
    g.fillCircle(51, 27, 3);
    g.fillCircle(72, 27, 3);
    g.strokeRoundedRect(20, 40, 82, 82, 20);
    g.strokeCircle(61, 28, 28);
    g.generateTexture('boss', 122, 128);
    g.destroy();
  }

  private static createSlash(
    scene: Phaser.Scene,
    key: string,
    width: number,
    height: number,
    fill: number,
    stroke: number,
  ): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(fill, 0.82);
    g.fillEllipse(width / 2, height / 2, width - 8, height - 8);
    g.lineStyle(4, stroke, 0.95);
    g.strokeEllipse(width / 2, height / 2, width - 8, height - 8);
    g.generateTexture(key, width, height);
    g.destroy();
  }

  private static createUppercut(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0x8de4ff, 0.78);
    g.fillTriangle(18, 112, 58, 8, 98, 112);
    g.lineStyle(4, 0x184767, 0.95);
    g.strokeTriangle(18, 112, 58, 8, 98, 112);
    g.generateTexture('effect-uppercut', 116, 124);
    g.destroy();
  }

  private static createAfterimage(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0xf1b33a, 0.42);
    g.fillRoundedRect(14, 12, 34, 54, 12);
    g.generateTexture('effect-afterimage', 64, 76);
    g.destroy();
  }

  private static createOrb(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0x56d7ff, 0.95);
    g.fillCircle(18, 18, 14);
    g.lineStyle(4, 0x17485a, 1);
    g.strokeCircle(18, 18, 14);
    g.fillStyle(0xffffff, 0.72);
    g.fillCircle(13, 13, 4);
    g.generateTexture('projectile-orb', 36, 36);
    g.destroy();
  }

  private static createHitBurst(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0xffffff, 0.9);
    for (let i = 0; i < 8; i += 1) {
      const angle = (Math.PI * 2 * i) / 8;
      g.fillCircle(24 + Math.cos(angle) * 16, 24 + Math.sin(angle) * 16, 4);
    }
    g.fillStyle(0xffd24a, 1);
    g.fillCircle(24, 24, 10);
    g.generateTexture('effect-hit', 48, 48);
    g.destroy();
  }

  private static createQuake(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.lineStyle(5, 0xd94444, 1);
    g.beginPath();
    g.moveTo(4, 26);
    g.lineTo(38, 8);
    g.lineTo(70, 28);
    g.lineTo(108, 10);
    g.lineTo(146, 26);
    g.strokePath();
    g.generateTexture('effect-quake', 150, 34);
    g.destroy();
  }

  private static createWarning(scene: Phaser.Scene): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0xd94444, 0.32);
    g.fillRoundedRect(0, 0, 170, 36, 18);
    g.lineStyle(3, 0xff7b7b, 0.9);
    g.strokeRoundedRect(2, 2, 166, 32, 16);
    g.generateTexture('effect-warning', 170, 36);
    g.destroy();
  }
}
