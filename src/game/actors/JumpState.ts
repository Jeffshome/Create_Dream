export class JumpState {
  private remainingJumps: number;
  private jumpHeld = false;

  constructor(private readonly maxJumps = 2) {
    this.remainingJumps = maxJumps;
  }

  get remaining(): number {
    return this.remainingJumps;
  }

  landed(): void {
    this.remainingJumps = this.maxJumps;
    this.jumpHeld = false;
  }

  releaseJump(): void {
    this.jumpHeld = false;
  }

  tryJump(pressed: boolean): boolean {
    if (!pressed) {
      this.releaseJump();
      return false;
    }
    if (this.jumpHeld || this.remainingJumps <= 0) return false;

    this.jumpHeld = true;
    this.remainingJumps -= 1;
    return true;
  }
}
