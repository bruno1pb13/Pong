import { Vector2D } from './Vector2D.js';
import { IGameObject, Bounds } from '../interfaces/IGameObject.js';
import { Paddle } from './Paddle.js';

export class Ball extends IGameObject {
  public position: Vector2D;
  public velocity: Vector2D;
  public radius: number;
  public maxSpeed: number;

  constructor(x: number, y: number, radius: number) {
    super();
    this.position = new Vector2D(x, y);
    this.velocity = new Vector2D(3, 2);
    this.radius = radius;
    this.maxSpeed = 8;
  }

  update(canvasWidth: number, canvasHeight: number): void {
    this.position = this.position.add(this.velocity);

    if (this.position.y - this.radius <= 0 || this.position.y + this.radius >= canvasHeight) {
      this.velocity.y = -this.velocity.y;
    }
  }

  reset(canvasWidth: number, canvasHeight: number): void {
    this.position = new Vector2D(canvasWidth / 2, canvasHeight / 2);
    this.velocity = new Vector2D(
      Math.random() > 0.5 ? 3 : -3,
      (Math.random() - 0.5) * 4
    );
  }

  checkPaddleCollision(paddle: Paddle): boolean {
    const ballBounds = this.getBounds();
    const paddleBounds = paddle.getBounds();

    return ballBounds.right >= paddleBounds.left &&
           ballBounds.left <= paddleBounds.right &&
           ballBounds.bottom >= paddleBounds.top &&
           ballBounds.top <= paddleBounds.bottom;
  }

  handlePaddleCollision(paddle: Paddle): void {
    const relativeIntersectY = (this.position.y) - (paddle.position.y + paddle.height / 2);
    const normalizedRelativeIntersectionY = relativeIntersectY / (paddle.height / 2);
    const bounceAngle = normalizedRelativeIntersectionY * Math.PI / 4;

    this.velocity.x = -this.velocity.x;
    this.velocity.y = Math.sin(bounceAngle) * Math.abs(this.velocity.x);

    const speed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.y * this.velocity.y);
    if (speed < this.maxSpeed) {
      const factor = Math.min(1.05, this.maxSpeed / speed);
      this.velocity.x *= factor;
      this.velocity.y *= factor;
    }
  }

  getBounds(): Bounds {
    return {
      left: this.position.x - this.radius,
      right: this.position.x + this.radius,
      top: this.position.y - this.radius,
      bottom: this.position.y + this.radius
    };
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}