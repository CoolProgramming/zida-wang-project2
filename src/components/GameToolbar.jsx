function GameToolbar({ title, timerLabel, onNewGame, onReset, message }) {
  return (
    <section className="toolbar">
      <div>
        <h2>{title}</h2>
        <p className="timer">Time: {timerLabel}</p>
      </div>

      <div className="toolbar-buttons">
        <button onClick={onNewGame}>New Game</button>
        <button onClick={onReset}>Reset</button>
      </div>

      {message && <p className="message">{message}</p>}
    </section>
  );
}

export default GameToolbar;