import { GameRenderer } from '../services/GameRenderer.js';
import { CollisionDetector } from '../services/CollisionDetector.js';
import { GameState } from '../services/GameState.js';
import { ScoreManager } from '../services/ScoreManager.js';
import { GameConfig, Config } from '../services/GameConfig.js';
import { GameEngine } from '../services/GameEngine.js';
import { GameObjectFactory } from '../factories/GameObjectFactory.js';
import { Ball } from '../entities/Ball.js';
import { Paddle } from '../entities/Paddle.js';
import { IGameObject } from '../interfaces/IGameObject.js';

export class PongGame {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private config: GameConfig;
  private gameState: GameState;
  private scoreManager: ScoreManager;
  private gameEngine: GameEngine;
  private renderer: GameRenderer;
  private gameObjects: IGameObject[];
  private keyboardHandler: ((event: KeyboardEvent) => void) | null;

  public paddle1!: Paddle;
  public paddle2!: Paddle;
  public ball!: Ball;

  constructor(canvas: HTMLCanvasElement, config: Partial<Config> = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;

    this.config = new GameConfig(config);
    this.gameState = new GameState();
    this.scoreManager = new ScoreManager(this.config.get('game.maxScore'));
    this.gameEngine = new GameEngine();

    this.renderer = new GameRenderer(this.canvas, this.ctx);
    this.gameObjects = [];
    this.keyboardHandler = null;

    this.initializeGame();
    this.setupKeyboardControls();
  }

  private initializeGame(): void {
    const gameObjects = GameObjectFactory.createGameObjects(
      this.canvas.width,
      this.canvas.height,
      this.config
    );

    this.paddle1 = gameObjects.paddle1;
    this.paddle2 = gameObjects.paddle2;
    this.ball = gameObjects.ball;

    this.gameObjects = [this.paddle1, this.paddle2, this.ball];
  }

  private setupKeyboardControls(): void {
    this.keyboardHandler = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'w':
        case 'W':
          this.handlePaddleMove(1, 'up');
          break;
        case 's':
        case 'S':
          this.handlePaddleMove(1, 'down');
          break;
        case 'ArrowUp':
          this.handlePaddleMove(2, 'up');
          break;
        case 'ArrowDown':
          this.handlePaddleMove(2, 'down');
          break;
        case ' ':
          event.preventDefault();
          this.restart();
          break;
        case 'd':
        case 'D':
          event.preventDefault();
          this.gameState.toggleDebug();
          break;
      }
    };

    document.addEventListener('keydown', this.keyboardHandler);
  }

  private handlePaddleMove(playerId: number, direction: 'up' | 'down'): void {
    if (!this.gameState.isPlaying()) return;

    // Only allow valid player IDs (1 or 2)
    if (playerId !== 1 && playerId !== 2) {
      return;
    }

    const paddle = playerId === 1 ? this.paddle1 : this.paddle2;

    if (direction === 'up') {
      paddle.moveUp();
    } else if (direction === 'down') {
      paddle.moveDown(this.canvas.height);
    }
  }

  private update(): void {
    if (!this.gameState.isPlaying()) return;

    this.ball.update(this.canvas.width, this.canvas.height);

    if (CollisionDetector.checkBallPaddleCollision(this.ball, this.paddle1)) {
      CollisionDetector.handleBallPaddleCollision(this.ball, this.paddle1);
    }

    if (CollisionDetector.checkBallPaddleCollision(this.ball, this.paddle2)) {
      CollisionDetector.handleBallPaddleCollision(this.ball, this.paddle2);
    }

    const wallCollision = CollisionDetector.checkBallWallCollision(this.ball, this.canvas.width);
    if (wallCollision.scored) {
      const scoringPlayer = wallCollision.side === 'left' ? 2 : 1;
      this.scoreManager.incrementScore(scoringPlayer);

      this.ball.reset(this.canvas.width, this.canvas.height);

      if (this.scoreManager.isGameComplete()) {
        this.gameState.setGameOver();
      }
    }
  }

  private render(): void {
    this.renderer.clear();
    this.renderer.drawCenterLine();

    const scores = this.scoreManager.getScores();
    this.renderer.drawScore(scores.player1, scores.player2);
    this.renderer.drawGameObjects(this.gameObjects);

    if (this.gameState.isDebugEnabled()) {
      this.renderer.drawDebugInfo(this.ball, this.paddle1, this.paddle2);
    }

    if (this.gameState.isGameOver()) {
      const winner = this.scoreManager.getWinner();
      if (winner !== null) {
        this.renderer.drawWinner(winner);
      }
    }
  }

  private gameLoop(): void {
    this.update();
    this.render();
  }

  public start(): void {
    this.gameEngine.start(() => this.gameLoop());
  }

  public restart(): void {
    this.gameState.setPlaying();
    this.scoreManager.reset();
    this.initializeGame();
  }

  public destroy(): void {
    this.gameEngine.stop();
    if (this.keyboardHandler) {
      document.removeEventListener('keydown', this.keyboardHandler);
      this.keyboardHandler = null;
    }
  }
}