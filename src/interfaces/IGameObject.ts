export interface Bounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export abstract class IGameObject {
  abstract update(...args: any[]): void;
  abstract draw(ctx: CanvasRenderingContext2D): void;
  abstract getBounds(): Bounds;
}