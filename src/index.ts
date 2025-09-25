export { PongGame } from './core/PongGame.js';

// Entities
export { Vector2D } from './entities/Vector2D.js';
export { Paddle } from './entities/Paddle.js';
export { Ball } from './entities/Ball.js';
export { PowerUp, PowerUpType } from './entities/PowerUp.js';

// Services
export { GameRenderer } from './services/GameRenderer.js';
export { CollisionDetector, WallCollision } from './services/CollisionDetector.js';
export { GameState, GameStateType } from './services/GameState.js';
export { ScoreManager, Score } from './services/ScoreManager.js';
export { GameConfig, Config, PaddleConfig, BallConfig, GameConfigInterface } from './services/GameConfig.js';
export { GameEngine, GameLoopCallback } from './services/GameEngine.js';

// Factories
export { GameObjectFactory, GameObjects } from './factories/GameObjectFactory.js';

// Interfaces
export { IGameObject, Bounds } from './interfaces/IGameObject.js';
export { IRenderer } from './interfaces/IRenderer.js';