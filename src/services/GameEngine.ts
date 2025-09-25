export type GameLoopCallback = () => void;

export class GameEngine {
  private animationId: number | null;
  private isRunning: boolean;
  private gameLoop: GameLoopCallback | null;

  constructor() {
    this.animationId = null;
    this.isRunning = false;
    this.gameLoop = null;
  }

  start(gameLoop: GameLoopCallback): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.gameLoop = gameLoop;
    this.run();
  }

  private run(): void {
    if (!this.isRunning || !this.gameLoop) return;

    this.gameLoop();
    this.animationId = requestAnimationFrame(() => this.run());
  }

  stop(): void {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  pause(): void {
    this.isRunning = false;
  }

  resume(): void {
    if (!this.isRunning && this.gameLoop) {
      this.isRunning = true;
      this.run();
    }
  }
}