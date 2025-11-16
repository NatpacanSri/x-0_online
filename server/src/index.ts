import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { GameService } from './services/GameService';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));
app.use(express.json());

const gameService = new GameService();

// Socket.io connection handler
io.on('connection', (socket) => {
  console.log(`✅ User connected: ${socket.id}`);

  // Create a new game room
  socket.on('createRoom', ({ playerName }: { playerName: string }) => {
    try {
      const roomCode = gameService.generateRoomCode();
      const game = gameService.createGame(roomCode, socket.id, playerName);
      
      socket.join(roomCode);
      
      socket.emit('roomCreated', {
        roomCode,
        game: {
          ...game,
          player1: game.player1,
          player2: null
        }
      });
      
      console.log(`🎮 Room created: ${roomCode} by ${playerName}`);
    } catch (error) {
      socket.emit('error', { message: 'Failed to create room' });
    }
  });

  // Join an existing room
  socket.on('joinRoom', ({ roomCode, playerName }: { roomCode: string; playerName: string }) => {
    try {
      const game = gameService.getGame(roomCode);
      
      if (!game) {
        socket.emit('error', { message: 'Room not found' });
        return;
      }
      
      if (game.player2) {
        socket.emit('error', { message: 'Room is full' });
        return;
      }
      
      const updatedGame = gameService.addPlayer2(roomCode, socket.id, playerName);
      
      if (!updatedGame) {
        socket.emit('error', { message: 'Failed to join room' });
        return;
      }
      
      socket.join(roomCode);
      
      // Notify both players
      io.to(roomCode).emit('playerJoined', {
        game: updatedGame
      });
      
      io.to(roomCode).emit('gameStart', {
        currentPlayer: updatedGame.currentTurn
      });
      
      console.log(`👥 ${playerName} joined room: ${roomCode}. Players: ${updatedGame.player1.name} (X) vs ${updatedGame.player2?.name} (O)`);
    } catch (error) {
      socket.emit('error', { message: 'Failed to join room' });
    }
  });

  // Make a move
  socket.on('makeMove', ({ roomCode, position }: { roomCode: string; position: number }) => {
    try {
      console.log(`🎯 Move attempt: room=${roomCode}, position=${position}, playerId=${socket.id}`);
      const game = gameService.makeMove(roomCode, position, socket.id);
      
      if (!game) {
        console.log(`❌ Invalid move rejected`);
        socket.emit('error', { message: 'Invalid move' });
        return;
      }
      
      console.log(`✅ Move accepted. Current turn: ${game.currentTurn}`);
      
      // Broadcast the updated board to all players in the room
      io.to(roomCode).emit('boardUpdate', {
        board: game.board,
        currentTurn: game.currentTurn,
        status: game.status
      });
      
      // If game is finished, emit game over event
      if (game.status === 'finished') {
        io.to(roomCode).emit('gameOver', {
          winner: game.winner,
          winningLine: game.winningLine
        });
        console.log(`🏆 Game finished in room ${roomCode}. Winner: ${game.winner}`);
      }
    } catch (error) {
      socket.emit('error', { message: 'Failed to make move' });
    }
  });

  // Restart the game
  socket.on('restartGame', ({ roomCode }: { roomCode: string }) => {
    try {
      const game = gameService.restartGame(roomCode);
      
      if (!game) {
        socket.emit('error', { message: 'Failed to restart game' });
        return;
      }
      
      io.to(roomCode).emit('gameRestarted', {
        board: game.board,
        currentTurn: game.currentTurn,
        status: game.status
      });
      
      console.log(`🔄 Game restarted in room: ${roomCode}`);
    } catch (error) {
      socket.emit('error', { message: 'Failed to restart game' });
    }
  });

  // Leave room
  socket.on('leaveRoom', ({ roomCode }: { roomCode: string }) => {
    try {
      socket.leave(roomCode);
      io.to(roomCode).emit('playerLeft', {
        message: 'Opponent left the game'
      });
      
      // Remove the game if both players have left
      gameService.removeGame(roomCode);
      console.log(`👋 Player left room: ${roomCode}`);
    } catch (error) {
      console.error('Error leaving room:', error);
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.id}`);
    
    // Find and clean up any games this player was in
    // This is a simple implementation - you might want to store socket-room mappings
    const rooms = Array.from(socket.rooms);
    rooms.forEach(roomCode => {
      if (roomCode !== socket.id) {
        io.to(roomCode).emit('playerLeft', {
          message: 'Opponent disconnected'
        });
        gameService.removeGame(roomCode);
      }
    });
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    activeGames: gameService.getActiveGamesCount(),
    timestamp: new Date().toISOString()
  });
});

// Clean up old games every hour
setInterval(() => {
  gameService.cleanupOldGames();
  console.log('🧹 Cleaned up old games');
}, 60 * 60 * 1000);

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 WebSocket server ready`);
});
