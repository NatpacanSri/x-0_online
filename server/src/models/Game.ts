import { Game, Player, PlayerSymbol } from '../types';

export class GameModel implements Game {
  roomCode: string;
  player1: Player;
  player2: Player | null;
  board: (PlayerSymbol | null)[];
  currentTurn: PlayerSymbol;
  winner: PlayerSymbol | 'draw' | null;
  winningLine: number[] | null;
  status: 'waiting' | 'playing' | 'finished';
  createdAt: Date;

  constructor(roomCode: string, player1: Player) {
    this.roomCode = roomCode;
    this.player1 = player1;
    this.player2 = null;
    this.board = Array(9).fill(null);
    this.currentTurn = 'X';
    this.winner = null;
    this.winningLine = null;
    this.status = 'waiting';
    this.createdAt = new Date();
  }

  addPlayer2(player: Player): void {
    this.player2 = player;
    this.status = 'playing';
  }

  makeMove(position: number, symbol: PlayerSymbol): void {
    this.board[position] = symbol;
    this.currentTurn = symbol === 'X' ? 'O' : 'X';
  }

  setWinner(winner: PlayerSymbol | 'draw', winningLine?: number[]): void {
    this.winner = winner;
    this.winningLine = winningLine || null;
    this.status = 'finished';
  }

  reset(): void {
    this.board = Array(9).fill(null);
    this.currentTurn = 'X';
    this.winner = null;
    this.winningLine = null;
    this.status = 'playing';
  }
}
