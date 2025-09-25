import { IGameObject } from './IGameObject.js';

export abstract class IRenderer {
  abstract clear(): void;
  abstract drawCenterLine(): void;
  abstract drawScore(score1: number, score2: number): void;
  abstract drawGameObjects(gameObjects: IGameObject[]): void;
  abstract drawWinner(winner: number): void;
  abstract drawDebugInfo(ball: IGameObject, paddle1: IGameObject, paddle2: IGameObject): void;
}