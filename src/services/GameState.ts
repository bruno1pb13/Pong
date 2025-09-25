export type GameStateType = 'playing' | 'gameOver' | 'paused';

export class GameState {
  private state: GameStateType;
  private debugMode: boolean;

  constructor() {
    this.state = 'playing';
    this.debugMode = false;
  }

  isPlaying(): boolean {
    return this.state === 'playing';
  }

  isGameOver(): boolean {
    return this.state === 'gameOver';
  }

  isPaused(): boolean {
    return this.state === 'paused';
  }

  setPlaying(): void {
    this.state = 'playing';
  }

  setGameOver(): void {
    this.state = 'gameOver';
  }

  setPaused(): void {
    this.state = 'paused';
  }

  toggleDebug(): void {
    this.debugMode = !this.debugMode;
  }

  isDebugEnabled(): boolean {
    return this.debugMode;
  }

  getState(): GameStateType {
    return this.state;
  }
}