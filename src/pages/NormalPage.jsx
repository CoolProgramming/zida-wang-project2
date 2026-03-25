import { useEffect } from "react";
import { useSudoku } from "../context/SudokuContext.jsx";
import GameToolbar from "../components/GameToolbar.jsx";
import SudokuBoard from "../components/SudokuBoard.jsx";

function NormalPage() {
  const { startGame, resetGame, timerLabel, message } = useSudoku();

  useEffect(() => {
    startGame("normal");
  }, []);

  return (
    <section className="card">
      <GameToolbar
        title="Normal Sudoku"
        timerLabel={timerLabel}
        message={message}
        onNewGame={() => startGame("normal")}
        onReset={resetGame}
      />
      <SudokuBoard />
    </section>
  );
}

export default NormalPage;