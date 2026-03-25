import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="card home">
      <h2>Welcome to Sudoku</h2>
      <p>Practice easy and normal Sudoku puzzles in a simple single-player app.</p>

      <div className="home-links">
        <Link className="button-link" to="/games">
          Play Game
        </Link>
        <Link className="button-link secondary" to="/rules">
          View Rules
        </Link>
      </div>
    </section>
  );
}

export default HomePage;