export interface Score {
  player1: number;
  player2: number;
}

export class ScoreManager {
  private maxScore: number;
  private scores: Score;
  private winner: number | null;

  constructor(maxScore: number = 2) {
    this.maxScore = maxScore;
    this.scores = { player1: 0, player2: 0 };
    this.winner = null;
  }

  getScore(playerId: number): number {
    return playerId === 1 ? this.scores.player1 : this.scores.player2;
  }

  getScores(): Score {
    return { ...this.scores };
  }

  incrementScore(playerId: number): void {
    if (playerId === 1) {
      this.scores.player1++;
    } else if (playerId === 2) {
      this.scores.player2++;
    }

    if (this.scores.player1 >= this.maxScore) {
      this.winner = 1;
    } else if (this.scores.player2 >= this.maxScore) {
      this.winner = 2;
    }
  }

  reset(): void {
    this.scores = { player1: 0, player2: 0 };
    this.winner = null;
  }

  hasWinner(): boolean {
    return this.winner !== null;
  }

  getWinner(): number | null {
    return this.winner;
  }

  isGameComplete(): boolean {
    return this.scores.player1 >= this.maxScore || this.scores.player2 >= this.maxScore;
  }
}