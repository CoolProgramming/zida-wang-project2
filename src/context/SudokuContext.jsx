import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createPuzzleState,
  cloneBoard,
  createConflictMap,
  isSolvedBoard,
  formatSeconds,
} from "../utils/sudoku.js";

const SudokuContext = createContext();

const STORAGE_KEY = "sudoku-vite-project";

export function SudokuProvider({ children }) {
  const [game, setGame] = useState({
    mode: null,
    size: 0,
    boxRows: 0,
    boxCols: 0,
    board: [],
    initialBoard: [],
    solvedBoard: [],
    fixedCells: [],
    selectedCell: null,
    seconds: 0,
    complete: false,
    message: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.mode && parsed.board) {
        setGame(parsed);
      }
    } catch (error) {
      console.error("Failed to load saved game:", error);
    }
  }, []);

  useEffect(() => {
    if (!game.mode || game.complete) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
  }, [game]);

  useEffect(() => {
    if (!game.mode || game.complete) return;

    const timer = setInterval(() => {
      setGame((prev) => ({
        ...prev,
        seconds: prev.seconds + 1,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, [game.mode, game.complete]);

  const startGame = (mode) => {
    const puzzleState = createPuzzleState(mode);
    setGame({
      ...puzzleState,
      selectedCell: null,
      seconds: 0,
      complete: false,
      message: "",
    });
  };

  const resetGame = () => {
    setGame((prev) => {
      if (!prev.mode) return prev;

      return {
        ...prev,
        board: cloneBoard(prev.initialBoard),
        selectedCell: null,
        seconds: 0,
        complete: false,
        message: "",
      };
    });
  };

  const clearGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGame({
      mode: null,
      size: 0,
      boxRows: 0,
      boxCols: 0,
      board: [],
      initialBoard: [],
      solvedBoard: [],
      fixedCells: [],
      selectedCell: null,
      seconds: 0,
      complete: false,
      message: "",
    });
  };

  const selectCell = (row, col) => {
    setGame((prev) => ({
      ...prev,
      selectedCell: { row, col },
    }));
  };

  const updateCell = (row, col, inputValue) => {
    setGame((prev) => {
      if (!prev.mode || prev.complete) return prev;
      if (prev.fixedCells[row][col]) return prev;

      const trimmed = inputValue.trim();
      let nextValue = 0;

      if (trimmed === "") {
        nextValue = 0;
      } else if (/^\d+$/.test(trimmed)) {
        const parsed = Number(trimmed);
        if (parsed < 1 || parsed > prev.size) return prev;
        nextValue = parsed;
      } else {
        return prev;
      }

      const nextBoard = cloneBoard(prev.board);
      nextBoard[row][col] = nextValue;

      const done = isSolvedBoard(nextBoard, prev.solvedBoard);

      if (done) {
        localStorage.removeItem(STORAGE_KEY);
      }

      return {
        ...prev,
        board: nextBoard,
        selectedCell: { row, col },
        complete: done,
        message: done ? "Congratulations! You solved the puzzle." : "",
      };
    });
  };

  const conflicts = useMemo(() => {
    if (!game.mode) return [];
    return createConflictMap(game.board, game.boxRows, game.boxCols);
  }, [game.board, game.mode, game.boxRows, game.boxCols]);

  const value = {
    ...game,
    conflicts,
    timerLabel: formatSeconds(game.seconds),
    startGame,
    resetGame,
    clearGame,
    selectCell,
    updateCell,
  };

  return (
    <SudokuContext.Provider value={value}>
      {children}
    </SudokuContext.Provider>
  );
}

export function useSudoku() {
  return useContext(SudokuContext);
}