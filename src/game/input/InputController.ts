import type { ActionIntent } from '../types';

export function mapKeysToIntent(keys: ReadonlySet<string>): ActionIntent {
  const left = keys.has('KeyA') || keys.has('ArrowLeft');
  const right = keys.has('KeyD') || keys.has('ArrowRight');
  const moveX = left === right ? 0 : left ? -1 : 1;

  return {
    moveX,
    jumpPressed: keys.has('KeyK') || keys.has('ArrowUp'),
    attackPressed: keys.has('KeyJ'),
    skill1Pressed: keys.has('KeyU'),
    skill2Pressed: keys.has('KeyI'),
    dashPressed: keys.has('KeyL'),
  };
}

export class InputController {
  private readonly pressedKeys = new Set<string>();

  keyDown(code: string): void {
    this.pressedKeys.add(code);
  }

  keyUp(code: string): void {
    this.pressedKeys.delete(code);
  }

  getIntent(): ActionIntent {
    return mapKeysToIntent(this.pressedKeys);
  }
}
