import { Ball } from '../entities/Ball.js';
import { Paddle } from '../entities/Paddle.js';
import { PowerUp, PowerUpType } from '../entities/PowerUp.js';
import { GameConfig, BallConfig, PaddleConfig } from '../services/GameConfig.js';

export interface GameObjects {
  paddle1: Paddle;
  paddle2: Paddle;
  ball: Ball;
}

export class GameObjectFactory {
  static createBall(x: number, y: number, config: BallConfig): Ball {
    const ball = new Ball(x, y, config.radius);
    ball.velocity.x = config.initialVelocity.x;
    ball.velocity.y = config.initialVelocity.y;
    ball.maxSpeed = config.maxSpeed;
    return ball;
  }

  static createPaddle(x: number, y: number, config: PaddleConfig, playerId: number): Paddle {
    const paddle = new Paddle(x, y, config.width, config.height, playerId);
    paddle.speed = config.speed;
    return paddle;
  }

  static createPowerUp(x: number, y: number, type: PowerUpType = 'speed'): PowerUp {
    return new PowerUp(x, y, type);
  }

  static createGameObjects(canvasWidth: number, canvasHeight: number, config: GameConfig): GameObjects {
    const paddleConfig = config.getPaddleConfig();
    const ballConfig = config.getBallConfig();

    const paddle1 = this.createPaddle(
      paddleConfig.player1X,
      (canvasHeight - paddleConfig.height) / 2,
      paddleConfig,
      1
    );

    const paddle2 = this.createPaddle(
      canvasWidth - paddleConfig.player2OffsetFromRight,
      (canvasHeight - paddleConfig.height) / 2,
      paddleConfig,
      2
    );

    const ball = this.createBall(
      canvasWidth / 2,
      canvasHeight / 2,
      ballConfig
    );

    return { paddle1, paddle2, ball };
  }
}