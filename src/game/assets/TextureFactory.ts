import Phaser from 'phaser';

type PixelRect = [x: number, y: number, width: number, height: number, color: number, alpha?: number];

export class TextureFactory {
  static createAll(scene: Phaser.Scene): void {
    this.createPlayer(scene);
    this.createGrunt(scene);
    this.createRanged(scene);
    this.createBoss(scene);
    this.createSlash(scene, 'effect-slash', 96, 28, 0xffd24a, 0x7a4319);
    this.createSlash(scene, 'effect-slash-wide', 122, 34, 0xffe07a, 0x7a4319);
    this.createSlash(scene, 'effect-dash-slash', 158, 38, 0x67c1ff, 0x184767);
    this.createUppercut(scene);
    this.createAfterimage(scene);
    this.createOrb(scene);
    this.createHitBurst(scene);
    this.createQuake(scene);
    this.createWarning(scene);
  }

  private static createPlayer(scene: Phaser.Scene): void {
    this.draw(scene, 'player', 72, 84, [
      [30, 4, 18, 6, 0xffdf5d],
      [24, 10, 30, 8, 0x5b3514],
      [22, 18, 34, 22, 0xf6c37a],
      [28, 24, 5, 5, 0x1f150d],
      [45, 24, 5, 5, 0x1f150d],
      [26, 40, 30, 30, 0xf1b33a],
      [22, 48, 38, 10, 0xd94444],
      [8, 50, 56, 6, 0x6b3f18],
      [24, 70, 12, 10, 0x35230f],
      [46, 70, 12, 10, 0x35230f],
      [20, 18, 4, 54, 0x35230f],
      [56, 18, 4, 54, 0x35230f],
    ]);
  }

  private static createGrunt(scene: Phaser.Scene): void {
    this.draw(scene, 'enemy-grunt', 64, 68, [
      [22, 6, 8, 10, 0x3d4c24],
      [38, 6, 8, 10, 0x3d4c24],
      [18, 16, 34, 22, 0xa6c96d],
      [25, 22, 5, 5, 0x1c220f],
      [40, 22, 5, 5, 0x1c220f],
      [14, 36, 42, 24, 0x75a64a],
      [10, 44, 8, 14, 0x4f7237],
      [52, 44, 8, 14, 0x4f7237],
      [18, 60, 12, 6, 0x253019],
      [42, 60, 12, 6, 0x253019],
    ]);
  }

  private static createRanged(scene: Phaser.Scene): void {
    this.draw(scene, 'enemy-ranged', 66, 72, [
      [22, 10, 28, 20, 0x9be3e8],
      [28, 18, 4, 4, 0x11252b],
      [40, 18, 4, 4, 0x11252b],
      [20, 30, 30, 34, 0x4fb4c8],
      [16, 42, 8, 14, 0x2c7f91],
      [48, 24, 8, 42, 0x6b3f18],
      [44, 10, 16, 10, 0xf3cf5a],
      [22, 64, 10, 6, 0x193b46],
      [40, 64, 10, 6, 0x193b46],
    ]);
  }

  private static createBoss(scene: Phaser.Scene): void {
    this.draw(scene, 'boss', 124, 132, [
      [34, 0, 14, 24, 0xd94444],
      [78, 0, 14, 24, 0xd94444],
      [34, 24, 58, 34, 0xc07cff],
      [50, 34, 7, 7, 0xffdf5d],
      [72, 34, 7, 7, 0xffdf5d],
      [18, 58, 88, 56, 0x8a55bd],
      [8, 68, 24, 28, 0x6e3c9a],
      [94, 68, 24, 28, 0x6e3c9a],
      [28, 114, 22, 12, 0x251733],
      [74, 114, 22, 12, 0x251733],
      [14, 58, 6, 56, 0x251733],
      [104, 58, 6, 56, 0x251733],
    ]);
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
    g.fillStyle(stroke, 0.95);
    g.fillRect(0, Math.floor(height / 2) - 7, width - 10, 14);
    g.fillStyle(fill, 0.95);
    g.fillRect(8, Math.floor(height / 2) - 4, width - 20, 8);
    g.fillRect(width - 26, Math.floor(height / 2) - 10, 18, 20);
    g.generateTexture(key, width, height);
    g.destroy();
  }

  private static createUppercut(scene: Phaser.Scene): void {
    this.draw(scene, 'effect-uppercut', 104, 128, [
      [48, 4, 12, 112, 0x184767, 0.9],
      [40, 18, 28, 94, 0x67c1ff, 0.86],
      [32, 46, 44, 58, 0x8de4ff, 0.8],
      [24, 82, 60, 20, 0xffffff, 0.42],
    ]);
  }

  private static createAfterimage(scene: Phaser.Scene): void {
    this.draw(scene, 'effect-afterimage', 64, 76, [
      [20, 8, 28, 58, 0xf1b33a, 0.35],
      [14, 28, 40, 8, 0xffdf5d, 0.28],
      [10, 44, 44, 8, 0xffffff, 0.2],
    ]);
  }

  private static createOrb(scene: Phaser.Scene): void {
    this.draw(scene, 'projectile-orb', 36, 24, [
      [4, 8, 26, 8, 0x17485a],
      [8, 4, 18, 16, 0x56d7ff],
      [12, 8, 6, 4, 0xffffff],
    ]);
  }

  private static createHitBurst(scene: Phaser.Scene): void {
    this.draw(scene, 'effect-hit', 48, 48, [
      [20, 4, 8, 40, 0xffd24a],
      [4, 20, 40, 8, 0xffd24a],
      [12, 12, 24, 24, 0xffffff, 0.85],
      [20, 20, 8, 8, 0xd94444],
    ]);
  }

  private static createQuake(scene: Phaser.Scene): void {
    this.draw(scene, 'effect-quake', 150, 34, [
      [0, 22, 34, 6, 0xd94444],
      [32, 14, 34, 6, 0xd94444],
      [64, 24, 38, 6, 0xd94444],
      [100, 12, 44, 6, 0xd94444],
      [20, 28, 12, 4, 0xff7b7b],
      [76, 28, 18, 4, 0xff7b7b],
    ]);
  }

  private static createWarning(scene: Phaser.Scene): void {
    this.draw(scene, 'effect-warning', 170, 36, [
      [0, 12, 170, 12, 0xd94444, 0.35],
      [8, 8, 154, 4, 0xff7b7b, 0.72],
      [8, 24, 154, 4, 0xff7b7b, 0.72],
    ]);
  }

  private static draw(scene: Phaser.Scene, key: string, width: number, height: number, rects: PixelRect[]): void {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(0x000000, 0);
    g.fillRect(0, 0, width, height);
    for (const [x, y, w, h, color, alpha = 1] of rects) {
      g.fillStyle(color, alpha);
      g.fillRect(x, y, w, h);
    }
    g.generateTexture(key, width, height);
    g.destroy();
  }
}
