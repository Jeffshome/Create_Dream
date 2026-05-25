import Phaser from 'phaser';
import { TextureFactory } from '../assets/TextureFactory';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  create(): void {
    TextureFactory.createAll(this);
    this.scene.start('GameScene');
  }
}
