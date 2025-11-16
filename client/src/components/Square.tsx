interface SquareProps {
  value: 'X' | 'O' | null;
  onClick: () => void;
  isWinning: boolean;
  disabled: boolean;
}

export default function Square({ value, onClick, isWinning, disabled }: SquareProps) {
  const handleClick = () => {
    console.log('Square clicked:', { value, disabled });
    if (!disabled && value === null) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled && value === null}
      className={`
        w-24 h-24 text-5xl font-bold rounded-lg
        transition-all duration-200 transform
        ${value === 'X' ? 'text-blue-500' : 'text-red-500'}
        ${isWinning ? 'bg-green-300 scale-110' : 'bg-white hover:bg-gray-100'}
        ${disabled && value === null ? 'cursor-not-allowed opacity-50' : value !== null ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105'}
        border-2 border-gray-300 shadow-md
      `}
    >
      {value}
    </button>
  );
}
