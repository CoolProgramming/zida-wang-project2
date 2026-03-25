import { Link } from "react-router-dom";

function GamesPage() {
  return (
    <section className="card">
      <h2>Game Selection</h2>
      <div className="game-list">
        <article className="game-item">
          <h3>Easy Sudoku</h3>
          <p>Author: David Wang</p>
          <Link className="button-link" to="/games/easy">
            Start Easy Game
          </Link>
        </article>

        <article className="game-item">
          <h3>Normal Sudoku</h3>
          <p>Author: David Wang</p>
          <Link className="button-link" to="/games/normal">
            Start Normal Game
          </Link>
        </article>
      </div>
    </section>
  );
}

export default GamesPage;