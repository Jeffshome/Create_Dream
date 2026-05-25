import { describe, expect, it } from 'vitest';
import { mapKeysToIntent } from '../../src/game/input/InputController';

describe('mapKeysToIntent', () => {
  it('maps movement and action keys to player intent', () => {
    expect(mapKeysToIntent(new Set(['KeyA', 'KeyJ', 'KeyK']))).toEqual({
      moveX: -1,
      jumpPressed: true,
      attackPressed: true,
      skill1Pressed: false,
      skill2Pressed: false,
      dashPressed: false,
    });
  });

  it('prefers neutral movement when opposite directions are pressed', () => {
    const intent = mapKeysToIntent(new Set(['ArrowLeft', 'ArrowRight', 'KeyL']));

    expect(intent.moveX).toBe(0);
    expect(intent.dashPressed).toBe(true);
  });
});
