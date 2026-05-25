import Phaser from 'phaser';
import { AssetLoader } from '../assets/AssetLoader';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  create(): void {
    AssetLoader.load(this);
    this.scene.start('GameScene');
  }
}
