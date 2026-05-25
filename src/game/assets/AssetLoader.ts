import Phaser from 'phaser';
import { TextureFactory } from './TextureFactory';

export class AssetLoader {
  static load(scene: Phaser.Scene): void {
    TextureFactory.createAll(scene);
  }
}
