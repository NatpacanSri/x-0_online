interface WaitingRoomProps {
  roomCode: string;
}

export default function WaitingRoom({ roomCode }: WaitingRoomProps) {
  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    alert('Room code copied to clipboard!');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto text-center space-y-6">
      <div className="animate-pulse">
        <div className="text-6xl mb-4">⏳</div>
        <h2 className="text-2xl font-bold text-gray-800">
          Waiting for opponent...
        </h2>
      </div>
      
      <div className="bg-gray-100 rounded-lg p-4">
        <p className="text-sm text-gray-600 mb-2">Room Code</p>
        <div className="flex items-center justify-center gap-3">
          <p className="text-3xl font-mono font-bold text-blue-600 tracking-wider">
            {roomCode}
          </p>
          <button
            onClick={copyRoomCode}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            📋 Copy
          </button>
        </div>
      </div>
      
      <p className="text-gray-600">
        Share this code with your friend to start playing!
      </p>
    </div>
  );
}
