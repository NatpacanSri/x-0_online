import Square from './Square';
import type { Board as BoardType } from '../types/game.types';

interface BoardProps {
  board: BoardType;
  onSquareClick: (index: number) => void;
  winningLine: number[] | null;
  disabled: boolean;
}

export default function Board({ board, onSquareClick, winningLine, disabled }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 p-4 bg-gray-100 rounded-xl shadow-lg">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          isWinning={winningLine?.includes(index) || false}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
