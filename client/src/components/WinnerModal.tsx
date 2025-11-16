import type { WinnerType } from "../types/game.types";


interface WinnerModalProps {
  winner: WinnerType;
  onRestart: () => void;
  onLeave: () => void;
  mySymbol: 'X' | 'O' | null;
}

export default function WinnerModal({ winner, onRestart, onLeave, mySymbol }: WinnerModalProps) {
  const getMessage = () => {
    if (winner === 'draw') {
      return {
        emoji: '🤝',
        title: "It's a Draw!",
        subtitle: 'Well played by both sides!'
      };
    }
    if (winner === mySymbol) {
      return {
        emoji: '🎉',
        title: 'You Won!',
        subtitle: 'Congratulations!'
      };
    }
    return {
      emoji: '😔',
      title: 'You Lost!',
      subtitle: 'Better luck next time!'
    };
  };

  const { emoji, title, subtitle } = getMessage();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-4 text-center space-y-6 animate-bounce-in">
        <div className="text-8xl">{emoji}</div>
        
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {title}
          </h2>
          <p className="text-gray-600">{subtitle}</p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
          >
            🔄 Play Again
          </button>
          <button
            onClick={onLeave}
            className="flex-1 px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors"
          >
            🚪 Leave
          </button>
        </div>
      </div>
    </div>
  );
}
