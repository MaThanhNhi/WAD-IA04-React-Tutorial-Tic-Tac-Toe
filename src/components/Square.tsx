import { type FC } from "react";
import { type CellValue } from "@/types";

interface SquareProps {
  value: CellValue;
  onSquareClick: () => void;
  isWinning: boolean;
}

export const Square: FC<SquareProps> = ({ value, onSquareClick, isWinning }) => {
  return (
    <button
      className={`
        w-20 h-20 sm:w-24 sm:h-24 
        text-3xl sm:text-4xl font-bold
        border-2 
        ${
          isWinning
            ? "bg-green-200 dark:bg-green-700 border-green-400 dark:border-green-500"
            : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600"
        }
        ${
          !value && !isWinning ? "hover:bg-gray-100 dark:hover:bg-gray-700" : ""
        }
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900
        disabled:cursor-not-allowed
        ${value === "X" ? "text-blue-600 dark:text-blue-400" : "text-red-600 dark:text-red-400"}
      `}
      onClick={onSquareClick}
      disabled={!!value}
      aria-label={value ? `Square filled with ${value}` : "Empty square"}
    >
      {value}
    </button>
  );
};