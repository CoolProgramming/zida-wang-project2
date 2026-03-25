import { useEffect } from "react";
import { useSudoku } from "../context/SudokuContext.jsx";
import GameToolbar from "../components/GameToolbar.jsx";
import SudokuBoard from "../components/SudokuBoard.jsx";

function EasyPage() {
  const { mode, startGame, resetGame, timerLabel, message } = useSudoku();

  useEffect(() => {
    startGame("easy");
  }, []);

  return (
    <section className="card">
      <GameToolbar
        title="Easy Sudoku"
        timerLabel={timerLabel}
        message={message}
        onNewGame={() => startGame("easy")}
        onReset={resetGame}
      />
      <SudokuBoard />
    </section>
  );
}

export default EasyPage;