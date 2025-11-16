export type PlayerSymbol = 'X' | 'O';
export type CellValue = PlayerSymbol | null;
export type Board = CellValue[];
export type GameStatus = 'waiting' | 'playing' | 'finished';
export type WinnerType = PlayerSymbol | 'draw' | null;

export interface Player {
  id: string;
  name: string;
  symbol: PlayerSymbol;
}

export interface Game {
  roomCode: string;
  player1: Player;
  player2: Player | null;
  board: Board;
  currentTurn: PlayerSymbol;
  winner: WinnerType;
  winningLine: number[] | null;
  status: GameStatus;
  createdAt: Date;
}

export interface WinResult {
  winner: PlayerSymbol;
  line: number[];
}
