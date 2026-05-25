import { describe, expect, it } from 'vitest';
import { JumpState } from '../../src/game/actors/JumpState';

describe('JumpState', () => {
  it('allows two jumps before landing', () => {
    const state = new JumpState(2);

    expect(state.tryJump(true)).toBe(true);
    state.releaseJump();
    expect(state.tryJump(true)).toBe(true);
    state.releaseJump();
    expect(state.tryJump(true)).toBe(false);
    expect(state.remaining).toBe(0);
  });

  it('resets jumps on landing', () => {
    const state = new JumpState(2);

    expect(state.tryJump(true)).toBe(true);
    state.releaseJump();
    expect(state.tryJump(true)).toBe(true);
    state.landed();

    expect(state.remaining).toBe(2);
    expect(state.tryJump(true)).toBe(true);
  });

  it('does not spend both jumps while the key is held', () => {
    const state = new JumpState(2);

    expect(state.tryJump(true)).toBe(true);
    expect(state.tryJump(true)).toBe(false);
    expect(state.remaining).toBe(1);
  });
});
