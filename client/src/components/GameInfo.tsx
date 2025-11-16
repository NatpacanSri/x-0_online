import type { Player, PlayerSymbol, WinnerType } from "../types/game.types";

interface GameInfoProps {
  currentTurn: PlayerSymbol;
  player1: Player | null;
  player2: Player | null;
  mySymbol: PlayerSymbol | null;
  winner: WinnerType;
  status: "waiting" | "playing" | "finished";
}

export default function GameInfo({
  currentTurn,
  player1,
  player2,
  mySymbol,
  winner,
  status,
}: GameInfoProps) {
  const getStatusText = () => {
    if (status === "waiting") {
      return "Waiting for opponent...";
    }

    if (status === "finished") {
      if (winner === "draw") {
        return "🤝 Draw!";
      }
      if (winner === mySymbol) {
        return "🎉 You Won!";
      }
      return "😔 You Lost!";
    }

    if (currentTurn === mySymbol) {
      return "✨ Your Turn";
    }
    return "⏳ Opponent's Turn";
  };

  const getStatusColor = () => {
    if (status === "finished") {
      if (winner === "draw") return "text-yellow-600";
      if (winner === mySymbol) return "text-green-600";
      return "text-red-600";
    }
    if (currentTurn === mySymbol) {
      return "text-blue-600";
    }
    return "text-gray-600";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
      <div className="text-center">
        <h2 className={`text-3xl font-bold ${getStatusColor()}`}>
          {getStatusText()}
        </h2>
      </div>

      <div className="flex justify-around pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-1">Player 1 (X)</p>
          <p
            className={`font-semibold ${
              mySymbol === "X" ? "text-blue-600" : "text-gray-700"
            }`}
          >
            {player1?.name || "Waiting..."}
            {mySymbol === "X" && " (You)"}
          </p>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500 mb-1">Player 2 (O)</p>
          <p
            className={`font-semibold ${
              mySymbol === "O" ? "text-red-600" : "text-gray-700"
            }`}
          >
            {player2?.name || "Waiting..."}
            {mySymbol === "O" && " (You)"}
          </p>
        </div>
      </div>
    </div>
  );
}
