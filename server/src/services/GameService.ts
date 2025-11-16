import { GameModel } from '../models/Game';
import { Board, PlayerSymbol, WinResult } from '../types';

export class GameService {
  private games: Map<string, GameModel> = new Map();

  // Winning combinations
  private readonly WINNING_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  /**
   * Generate a random room code
   */
  generateRoomCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // Check if code already exists
    if (this.games.has(code)) {
      return this.generateRoomCode(); // Recursively generate new code
    }
    return code;
  }

  /**
   * Create a new game room
   */
  createGame(roomCode: string, player1Id: string, player1Name: string): GameModel {
    const game = new GameModel(roomCode, {
      id: player1Id,
      name: player1Name,
      symbol: 'X'
    });
    this.games.set(roomCode, game);
    return game;
  }

  /**
   * Get a game by room code
   */
  getGame(roomCode: string): GameModel | undefined {
    return this.games.get(roomCode);
  }

  /**
   * Add player 2 to the game
   */
  addPlayer2(roomCode: string, player2Id: string, player2Name: string): GameModel | null {
    const game = this.games.get(roomCode);
    if (!game || game.player2) {
      return null;
    }
    game.addPlayer2({
      id: player2Id,
      name: player2Name,
      symbol: 'O'
    });
    return game;
  }

  /**
   * Check if a move is valid
   */
  isValidMove(game: GameModel, position: number, playerId: string): boolean {
    console.log('Validating move:', {
      position,
      playerId,
      player1Id: game.player1.id,
      player2Id: game.player2?.id,
      currentTurn: game.currentTurn,
      boardPosition: game.board[position],
      status: game.status
    });

    // Check if position is valid
    if (position < 0 || position > 8) {
      console.log('Invalid position');
      return false;
    }

    // Check if cell is empty
    if (game.board[position] !== null) {
      console.log('Cell not empty');
      return false;
    }

    // Check if game is still playing
    if (game.status !== 'playing') {
      console.log('Game not playing, status:', game.status);
      return false;
    }

    // Check if it's the player's turn
    const isPlayer1 = game.player1.id === playerId;
    const isPlayer2 = game.player2?.id === playerId;
    
    console.log('Player check:', { isPlayer1, isPlayer2 });
    
    if (isPlayer1 && game.currentTurn !== 'X') {
      console.log('Not player 1 turn');
      return false;
    }
    if (isPlayer2 && game.currentTurn !== 'O') {
      console.log('Not player 2 turn');
      return false;
    }
    
    if (!isPlayer1 && !isPlayer2) {
      console.log('Player not in game');
      return false;
    }

    console.log('Move is valid!');
    return true;
  }

  /**
   * Make a move
   */
  makeMove(roomCode: string, position: number, playerId: string): GameModel | null {
    const game = this.games.get(roomCode);
    if (!game) {
      return null;
    }

    if (!this.isValidMove(game, position, playerId)) {
      return null;
    }

    // Determine player symbol
    const symbol = game.player1.id === playerId ? 'X' : 'O';
    
    // Make the move
    game.makeMove(position, symbol);

    // Check for winner
    const winResult = this.checkWinner(game.board);
    if (winResult) {
      game.setWinner(winResult.winner, winResult.line);
    } else if (this.isBoardFull(game.board)) {
      game.setWinner('draw');
    }

    return game;
  }

  /**
   * Check if there's a winner
   */
  checkWinner(board: Board): WinResult | null {
    for (const line of this.WINNING_LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return {
          winner: board[a] as PlayerSymbol,
          line
        };
      }
    }
    return null;
  }

  /**
   * Check if the board is full
   */
  isBoardFull(board: Board): boolean {
    return board.every(cell => cell !== null);
  }

  /**
   * Restart the game
   */
  restartGame(roomCode: string): GameModel | null {
    const game = this.games.get(roomCode);
    if (!game || !game.player2) {
      return null;
    }
    game.reset();
    return game;
  }

  /**
   * Remove a game
   */
  removeGame(roomCode: string): void {
    this.games.delete(roomCode);
  }

  /**
   * Get all active games count
   */
  getActiveGamesCount(): number {
    return this.games.size;
  }

  /**
   * Clean up old games (optional - can be called periodically)
   */
  cleanupOldGames(maxAge: number = 24 * 60 * 60 * 1000): void {
    const now = new Date().getTime();
    for (const [roomCode, game] of this.games.entries()) {
      const gameAge = now - game.createdAt.getTime();
      if (gameAge > maxAge) {
        this.games.delete(roomCode);
      }
    }
  }
}
