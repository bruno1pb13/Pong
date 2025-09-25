import { Vector2D } from './Vector2D.js';
import { IGameObject, Bounds } from '../interfaces/IGameObject.js';

export class Paddle extends IGameObject {
  public position: Vector2D;
  public width: number;
  public height: number;
  public playerId: number;
  public speed: number;

  constructor(x: number, y: number, width: number, height: number, playerId: number) {
    super();
    this.position = new Vector2D(x, y);
    this.width = width;
    this.height = height;
    this.playerId = playerId;
    this.speed = 12;
  }

  update(): void {
    // Paddles are controlled by input, no automatic update needed
  }

  moveUp(): void {
    this.position.y = Math.max(0, this.position.y - this.speed);
  }

  moveDown(canvasHeight: number): void {
    this.position.y = Math.min(canvasHeight - this.height, this.position.y + this.speed);
  }

  getBounds(): Bounds {
    return {
      left: this.position.x,
      right: this.position.x + this.width,
      top: this.position.y,
      bottom: this.position.y + this.height
    };
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}