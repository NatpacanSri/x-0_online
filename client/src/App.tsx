import { useState } from 'react';
import { useGame } from './hooks/useGame';
import Board from './components/Board';
import GameInfo from './components/GameInfo';
import WaitingRoom from './components/WaitingRoom';
import WinnerModal from './components/WinnerModal';

function App() {
  const [playerName, setPlayerName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [showJoinForm, setShowJoinForm] = useState(false);

  const {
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
  } = useGame();

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim()) {
      createRoom(playerName.trim());
    }
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim() && joinCode.trim()) {
      joinRoom(joinCode.trim().toUpperCase(), playerName.trim());
    }
  };

  const handleSquareClick = (index: number) => {
    console.log('handleSquareClick called:', {
      index,
      mySymbol,
      currentTurn,
      status,
      isMyTurn: currentTurn === mySymbol
    });
    makeMove(index);
  };

  const handleLeave = () => {
    leaveRoom();
    setPlayerName('');
    setJoinCode('');
    setShowJoinForm(false);
  };

  // Main menu
  if (status === 'idle') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-2">
              Tic-Tac-Toe
            </h1>
            <p className="text-gray-600">Online Multiplayer</p>
            <div className="mt-4">
              {connected ? (
                <span className="text-green-600 text-sm">🟢 Connected</span>
              ) : (
                <span className="text-red-600 text-sm">🔴 Disconnected</span>
              )}
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {!showJoinForm ? (
            <form onSubmit={handleCreateRoom} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                  maxLength={20}
                />
              </div>
              
              <button
                type="submit"
                disabled={!connected}
                className="w-full px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                🎮 Create New Room
              </button>
              
              <button
                type="button"
                onClick={() => setShowJoinForm(true)}
                disabled={!connected}
                className="w-full px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                🚪 Join Existing Room
              </button>
            </form>
          ) : (
            <form onSubmit={handleJoinRoom} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                  maxLength={20}
                />
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Room Code
                </label>
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="Enter room code"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none font-mono"
                  required
                  maxLength={6}
                />
              </div>
              
              <button
                type="submit"
                disabled={!connected}
                className="w-full px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Join Room
              </button>
              
              <button
                type="button"
                onClick={() => setShowJoinForm(false)}
                className="w-full px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors"
              >
                Back
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Game screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-2">Tic-Tac-Toe</h1>
          {roomCode && (
            <p className="text-lg">Room: <span className="font-mono font-bold">{roomCode}</span></p>
          )}
        </div>

        {error && (
          <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Waiting Room */}
        {status === 'waiting' && roomCode && (
          <WaitingRoom roomCode={roomCode} />
        )}

        {/* Game Info */}
        {(status === 'playing' || status === 'finished') && (
          <GameInfo
            currentTurn={currentTurn}
            player1={player1}
            player2={player2}
            mySymbol={mySymbol}
            winner={winner}
            status={status}
          />
        )}

        {/* Game Board */}
        {(status === 'playing' || status === 'finished') && (
          <div className="flex justify-center">
            <Board
              board={board}
              onSquareClick={handleSquareClick}
              winningLine={winningLine}
              disabled={status !== 'playing'}
            />
          </div>
        )}

        {/* Leave Button */}
        <div className="text-center">
          <button
            onClick={handleLeave}
            className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
          >
            🚪 Leave Room
          </button>
        </div>

        {/* Winner Modal */}
        {status === 'finished' && winner && (
          <WinnerModal
            winner={winner}
            onRestart={restartGame}
            onLeave={handleLeave}
            mySymbol={mySymbol}
          />
        )}
      </div>
    </div>
  );
}

export default App;
