import { Vector2D } from './Vector2D.js';
import { IGameObject, Bounds } from '../interfaces/IGameObject.js';

export type PowerUpType = 'speed' | 'size' | 'slow';

export class PowerUp extends IGameObject {
  public position: Vector2D;
  public type: PowerUpType;
  public radius: number;
  public collected: boolean;

  constructor(x: number, y: number, type: PowerUpType = 'speed') {
    super();
    this.position = new Vector2D(x, y);
    this.type = type;
    this.radius = 8;
    this.collected = false;
  }

  update(): void {
    // Power-ups don't move by default, but could be extended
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
    if (this.collected) return;

    ctx.fillStyle = this.getColor();
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Draw icon based on type
    ctx.fillStyle = '#000';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(this.getIcon(), this.position.x, this.position.y + 4);
  }

  private getColor(): string {
    const colors: Record<PowerUpType, string> = {
      speed: '#00ff00',
      size: '#0066ff',
      slow: '#ff6600'
    };
    return colors[this.type] || '#ffffff';
  }

  private getIcon(): string {
    const icons: Record<PowerUpType, string> = {
      speed: '⚡',
      size: '◆',
      slow: '❄'
    };
    return icons[this.type] || '?';
  }

  collect(): void {
    this.collected = true;
  }
}