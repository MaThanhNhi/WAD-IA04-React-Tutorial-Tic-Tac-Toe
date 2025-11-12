import { type FC, useState, useEffect } from "react";
import { Board } from "./Board";
import { type CellValue } from "@/types";

// Helper to calculate move location from square index
function getMoveLocation(
  prevSquares: CellValue[],
  nextSquares: CellValue[],
): string {
  for (let i = 0; i < nextSquares.length; i++) {
    if (prevSquares[i] !== nextSquares[i]) {
      const row = Math.floor(i / 3) + 1; // 1-indexed
      const col = (i % 3) + 1; // 1-indexed
      return `(${row}, ${col})`;
    }
  }
  return "";
}

export const Game: FC = () => {
  const [history, setHistory] = useState<CellValue[][]>([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true); // Sort order state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Initialize from DOM (set in main.tsx)
    return document.documentElement.classList.contains("dark");
  });

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  // Persist theme preference
  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  function handlePlay(nextSquares: CellValue[]) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  function toggleSortOrder() {
    setIsAscending(!isAscending);
  }

  function toggleTheme() {
    setIsDarkMode(!isDarkMode);
    // Toggle dark class on document element for Tailwind dark mode
    document.documentElement.classList.toggle("dark");
  }

  // Build move list with locations
  const moves = history.map((squares, move) => {
    const location =
      move > 0 ? getMoveLocation(history[move - 1], squares) : "";
    const isCurrentMove = move === currentMove;

    let description;
    if (move > 0) {
      description = `Go to move #${move} ${location}`;
    } else {
      description = "Go to game start";
    }

    // For current move, show a message instead of a button
    if (isCurrentMove && move > 0) {
      return (
        <li key={move} className="mb-2">
          <div className="px-4 py-2 text-gray-700 dark:text-gray-300 font-semibold italic">
            You are at move #{move} {location}
          </div>
        </li>
      );
    } else if (isCurrentMove && move === 0) {
      return (
        <li key={move} className="mb-2">
          <div className="px-4 py-2 text-gray-700 dark:text-gray-300 font-semibold italic">
            You are at game start
          </div>
        </li>
      );
    }

    return (
      <li key={move} className="mb-2">
        <button
          onClick={() => jumpTo(move)}
          className="w-full text-left px-4 py-2 rounded-lg 
                     bg-blue-500 hover:bg-blue-600 
                     dark:bg-blue-600 dark:hover:bg-blue-700
                     text-white font-medium
                     transition-all duration-200
                     shadow-sm hover:shadow-md
                     focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        >
          {description}
        </button>
      </li>
    );
  });

  // Sort moves based on toggle
  const displayedMoves = isAscending ? moves : [...moves].reverse();
  return (
    <div
      className={`min-h-screen flex flex-col bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300 ${isDarkMode ? "dark" : ""}`}
    >
      <div className="container mx-auto px-4 py-8 flex-1 flex flex-col">
        {/* Header with Theme Toggle */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
            Tic-Tac-Toe
          </h1>
          <button
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white dark:bg-gray-700 shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <svg
                className="w-6 h-6 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6 text-gray-700"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
        </div>

        {/* Game Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start justify-start lg:justify-center flex-1">
          {/* Game Board */}
          <div className="shrink-0">
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
            />
          </div>

          {/* Game Info Panel */}
          <div className="w-full max-w-sm lg:max-w-none lg:w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 transition-colors duration-300">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Move History
              </h2>
              <button
                onClick={toggleSortOrder}
                className="px-4 py-2 rounded-lg 
                           bg-gray-200 hover:bg-gray-300 
                           dark:bg-gray-700 dark:hover:bg-gray-600
                           text-gray-800 dark:text-gray-200
                           text-sm font-medium
                           transition-all duration-200
                           shadow-sm hover:shadow-md
                           focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                aria-label={`Sort ${isAscending ? "descending" : "ascending"}`}
              >
                {isAscending ? "↓ Desc" : "↑ Asc"}
              </button>
            </div>
            <ol className="space-y-1 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
              {displayedMoves}
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>
            Web Application Development - IA04-React-Tutorial - Tic-Tac-Toe -
            HCMUS
          </p>
        </div>
      </div>

      {/* Custom scrollbar styles (inline for this component) */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #CBD5E0;
          border-radius: 4px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4A5568;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #A0AEC0;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #718096;
        }
      `}</style>
    </div>
  );
};
