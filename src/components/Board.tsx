import { type FC } from "react";
import { Square } from "./Square";
import { type CellValue } from "@/types";

interface BoardProps {
  xIsNext: boolean;
  squares: CellValue[];
  onPlay: (nextSquares: CellValue[]) => void;
}

// Enhanced winner calculation that returns both winner and winning line positions
function calculateWinner(
  squares: CellValue[],
): { winner: CellValue; line: number[] } | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

// Check if the game is a draw (all squares filled, no winner)
function isDraw(squares: CellValue[]): boolean {
  return (
    squares.every((square) => square !== null) && !calculateWinner(squares)
  );
}

export const Board: FC<BoardProps> = ({ xIsNext, squares, onPlay }) => {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  const winnerData = calculateWinner(squares);
  const winner = winnerData?.winner;
  const winningLine = winnerData?.line || [];
  const draw = isDraw(squares);

  let status;
  if (winner) {
    status = `🎉 Winner: ${winner}`;
  } else if (draw) {
    status = "🤝 It's a draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="flex flex-col items-center">
      <div className="mb-6 text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100 animate-fade-in">
        {status}
      </div>
      <div className="inline-grid grid-cols-3 gap-0 border-4 border-gray-400 dark:border-gray-600 rounded-lg overflow-hidden shadow-xl">
        {[0, 1, 2].map((row) => (
          <div key={row} className="contents">
            {[0, 1, 2].map((col) => {
              const index = row * 3 + col;
              return (
                <Square
                  key={index}
                  value={squares[index]}
                  onSquareClick={() => handleClick(index)}
                  isWinning={winningLine.includes(index)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
