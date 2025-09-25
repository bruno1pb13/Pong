export interface PaddleConfig {
  width: number;
  height: number;
  speed: number;
  player1X: number;
  player2OffsetFromRight: number;
}

export interface BallConfig {
  radius: number;
  maxSpeed: number;
  initialVelocity: {
    x: number;
    y: number;
  };
}

export interface GameConfigInterface {
  maxScore: number;
}

export interface Config {
  paddle: PaddleConfig;
  ball: BallConfig;
  game: GameConfigInterface;
}

export class GameConfig {
  private config: Config;

  static get DEFAULT_CONFIG(): Config {
    return {
      paddle: {
        width: 20,
        height: 100,
        speed: 12,
        player1X: 30,
        player2OffsetFromRight: 50
      },
      ball: {
        radius: 10,
        maxSpeed: 8,
        initialVelocity: { x: 3, y: 2 }
      },
      game: {
        maxScore: 2
      }
    };
  }

  constructor(customConfig: Partial<Config> = {}) {
    this.config = { ...GameConfig.DEFAULT_CONFIG, ...customConfig };
  }

  get(path: string): any {
    return path.split('.').reduce((obj: any, key: string) => obj?.[key], this.config);
  }

  getPaddleConfig(): PaddleConfig {
    return this.config.paddle;
  }

  getBallConfig(): BallConfig {
    return this.config.ball;
  }

  getGameConfig(): GameConfigInterface {
    return this.config.game;
  }
}