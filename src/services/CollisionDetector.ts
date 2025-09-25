import { Ball } from '../entities/Ball.js';
import { Paddle } from '../entities/Paddle.js';

export interface WallCollision {
  side: 'left' | 'right' | null;
  scored: boolean;
}

export class CollisionDetector {
  static checkBallPaddleCollision(ball: Ball, paddle: Paddle): boolean {
    return ball.checkPaddleCollision(paddle);
  }

  static checkBallWallCollision(ball: Ball, canvasWidth: number): WallCollision {
    const ballBounds = ball.getBounds();

    if (ballBounds.left <= 0) {
      return { side: 'left', scored: true };
    }

    if (ballBounds.right >= canvasWidth) {
      return { side: 'right', scored: true };
    }

    return { side: null, scored: false };
  }

  static handleBallPaddleCollision(ball: Ball, paddle: Paddle): void {
    ball.handlePaddleCollision(paddle);
  }
}