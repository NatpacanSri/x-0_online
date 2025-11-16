import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import type { Game, Board, PlayerSymbol, WinnerType } from '../types/game.types';

const SOCKET_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';

interface UseGameReturn {
  // Connection
  connected: boolean;
  
  // Game state
  roomCode: string | null;
  board: Board;
  currentTurn: PlayerSymbol;
  mySymbol: PlayerSymbol | null;
  player1: Game['player1'] | null;
  player2: Game['player2'] | null;
  winner: WinnerType;
  winningLine: number[] | null;
  status: 'idle' | 'waiting' | 'playing' | 'finished';
  error: string | null;
  
  // Actions
  createRoom: (playerName: string) => void;
  joinRoom: (roomCode: string, playerName: string) => void;
  makeMove: (position: number) => void;
  restartGame: () => void;
  leaveRoom: () => void;
}

export function useGame(): UseGameReturn {
  const socketRef = useRef<Socket | null>(null);
  
  const [connected, setConnected] = useState(false);
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentTurn, setCurrentTurn] = useState<PlayerSymbol>('X');
  const [mySymbol, setMySymbol] = useState<PlayerSymbol | null>(null);
  const [player1, setPlayer1] = useState<Game['player1'] | null>(null);
  const [player2, setPlayer2] = useState<Game['player2'] | null>(null);
  const [winner, setWinner] = useState<WinnerType>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [status, setStatus] = useState<'idle' | 'waiting' | 'playing' | 'finished'>('idle');
  const [error, setError] = useState<string | null>(null);

  const resetGame = useCallback(() => {
    setRoomCode(null);
    setBoard(Array(9).fill(null));
    setCurrentTurn('X');
    setMySymbol(null);
    setPlayer1(null);
    setPlayer2(null);
    setWinner(null);
    setWinningLine(null);
    setStatus('idle');
    setError(null);
  }, []);

  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io(SOCKET_URL);

    const socket = socketRef.current;

    // Connection events
    socket.on('connect', () => {
      console.log('Connected to server');
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnected(false);
    });

    // Room created
    socket.on('roomCreated', ({ roomCode: code, game }: { roomCode: string; game: Game }) => {
      console.log('Room created:', code);
      setRoomCode(code);
      setMySymbol('X');
      setPlayer1(game.player1);
      setPlayer2(null);
      setStatus('waiting');
      setBoard(Array(9).fill(null));
      setCurrentTurn('X');
      setWinner(null);
      setWinningLine(null);
      setError(null);
    });

    // Player joined
    socket.on('playerJoined', ({ game }: { game: Game }) => {
      console.log('Player joined', game);
      setRoomCode(game.roomCode);  // Set room code for player 2
      setPlayer1(game.player1);
      setPlayer2(game.player2);
      setBoard(game.board);
      setCurrentTurn(game.currentTurn);
      
      // Determine my symbol
      if (socket.id === game.player1.id) {
        setMySymbol('X');
      } else {
        setMySymbol('O');
      }
      
      console.log('My symbol:', socket.id === game.player1.id ? 'X' : 'O', 'Room:', game.roomCode);
    });

    // Game started
    socket.on('gameStart', ({ currentPlayer }: { currentPlayer: PlayerSymbol }) => {
      console.log('Game started, current player:', currentPlayer);
      setStatus('playing');
      setCurrentTurn(currentPlayer);
    });

    // Board updated
    socket.on('boardUpdate', ({ 
      board: newBoard, 
      currentTurn: turn,
      status: gameStatus
    }: { 
      board: Board; 
      currentTurn: PlayerSymbol;
      status: string;
    }) => {
      console.log('Board updated');
      setBoard(newBoard);
      setCurrentTurn(turn);
      if (gameStatus === 'finished') {
        setStatus('finished');
      }
    });

    // Game over
    socket.on('gameOver', ({ 
      winner: gameWinner, 
      winningLine: line 
    }: { 
      winner: WinnerType; 
      winningLine: number[] | null;
    }) => {
      console.log('Game over. Winner:', gameWinner);
      setWinner(gameWinner);
      setWinningLine(line);
      setStatus('finished');
    });

    // Game restarted
    socket.on('gameRestarted', ({ 
      board: newBoard, 
      currentTurn: turn 
    }: { 
      board: Board; 
      currentTurn: PlayerSymbol;
    }) => {
      console.log('Game restarted');
      setBoard(newBoard);
      setCurrentTurn(turn);
      setWinner(null);
      setWinningLine(null);
      setStatus('playing');
    });

    // Player left
    socket.on('playerLeft', ({ message }: { message: string }) => {
      console.log('Player left:', message);
      setError(message);
      setStatus('idle');
      // Reset game state
      setTimeout(() => {
        resetGame();
      }, 3000);
    });

    // Error
    socket.on('error', ({ message }: { message: string }) => {
      console.error('Error:', message);
      setError(message);
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, [resetGame]);

  const createRoom = (playerName: string) => {
    if (!socketRef.current) return;
    socketRef.current.emit('createRoom', { playerName });
  };

  const joinRoom = (code: string, playerName: string) => {
    if (!socketRef.current) return;
    socketRef.current.emit('joinRoom', { roomCode: code, playerName });
  };

  const makeMove = (position: number) => {
    console.log('makeMove called with:', { 
      position, 
      hasSocket: !!socketRef.current, 
      roomCode,
      mySymbol,
      currentTurn 
    });
    
    if (!socketRef.current) {
      console.error('No socket connection');
      return;
    }
    
    if (!roomCode) {
      console.error('No room code');
      return;
    }
    
    console.log('Emitting makeMove to server:', { roomCode, position });
    socketRef.current.emit('makeMove', { roomCode, position });
  };

  const restartGame = () => {
    if (!socketRef.current || !roomCode) return;
    socketRef.current.emit('restartGame', { roomCode });
  };

  const leaveRoom = () => {
    if (!socketRef.current || !roomCode) return;
    socketRef.current.emit('leaveRoom', { roomCode });
    resetGame();
  };

  return {
    connected,
    roomCode,
    board,
    currentTurn,
    mySymbol,
    player1,
    player2,
    winner,
    winningLine,
    status,
    error,
    createRoom,
    joinRoom,
    makeMove,
    restartGame,
    leaveRoom,
  };
}
