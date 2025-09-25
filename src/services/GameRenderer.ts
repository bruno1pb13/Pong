import { IRenderer } from '../interfaces/IRenderer.js';
import { IGameObject } from '../interfaces/IGameObject.js';

export class GameRenderer extends IRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    super();
    this.canvas = canvas;
    this.ctx = ctx;
  }

  clear(): void {
    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawCenterLine(): void {
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 2;
    this.ctx.setLineDash([5, 15]);
    this.ctx.beginPath();
    this.ctx.moveTo(this.canvas.width / 2, 0);
    this.ctx.lineTo(this.canvas.width / 2, this.canvas.height);
    this.ctx.stroke();
    this.ctx.setLineDash([]);
  }

  drawScore(score1: number, score2: number): void {
    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = '48px Arial';
    this.ctx.textAlign = 'center';

    this.ctx.fillText(score1.toString(), this.canvas.width / 4, 60);
    this.ctx.fillText(score2.toString(), (3 * this.canvas.width) / 4, 60);
  }

  drawGameObjects(gameObjects: IGameObject[]): void {
    gameObjects.forEach((obj) => {
      obj.draw(this.ctx);
    });
  }

  drawWinner(winner: number): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = '36px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(`Player ${winner} Wins!`, this.canvas.width / 2, this.canvas.height / 2);

    this.ctx.font = '18px Arial';
    this.ctx.fillText('Press SPACE to restart', this.canvas.width / 2, this.canvas.height / 2 + 50);
  }

  drawDebugInfo(ball: IGameObject, paddle1: IGameObject, paddle2: IGameObject): void {
    const padding = 10;
    const lineHeight = 16;
    let yPos = padding + lineHeight;

    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(padding, padding, 300, 140);

    this.ctx.fillStyle = '#00ff00';
    this.ctx.font = '14px monospace';
    this.ctx.textAlign = 'left';

    this.ctx.fillText('=== DEBUG INFO ===', padding + 10, yPos);
    yPos += lineHeight + 5;

    // Type assertions to access specific properties
    const ballObj = ball as any;
    const paddle1Obj = paddle1 as any;
    const paddle2Obj = paddle2 as any;

    this.ctx.fillText(`Ball Position: (${ballObj.position.x.toFixed(1)}, ${ballObj.position.y.toFixed(1)})`, padding + 10, yPos);
    yPos += lineHeight;

    this.ctx.fillText(`Ball Velocity: (${ballObj.velocity.x.toFixed(1)}, ${ballObj.velocity.y.toFixed(1)})`, padding + 10, yPos);
    yPos += lineHeight;

    const speed = Math.sqrt(ballObj.velocity.x * ballObj.velocity.x + ballObj.velocity.y * ballObj.velocity.y);
    this.ctx.fillText(`Ball Speed: ${speed.toFixed(1)}`, padding + 10, yPos);
    yPos += lineHeight;

    const angle = Math.atan2(ballObj.velocity.y, ballObj.velocity.x) * (180 / Math.PI);
    this.ctx.fillText(`Ball Angle: ${angle.toFixed(1)}°`, padding + 10, yPos);
    yPos += lineHeight;

    this.ctx.fillText(`P1 Y: ${paddle1Obj.position.y.toFixed(1)}`, padding + 10, yPos);
    yPos += lineHeight;

    this.ctx.fillText(`P2 Y: ${paddle2Obj.position.y.toFixed(1)}`, padding + 10, yPos);
    yPos += lineHeight;

    this.ctx.fillStyle = '#ffff00';
    this.ctx.font = '12px monospace';
    this.ctx.fillText('Press D to toggle debug', padding + 10, yPos);
  }
}