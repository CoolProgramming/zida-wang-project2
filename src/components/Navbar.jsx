import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <h1 className="brand">Sudoku</h1>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/games">Games</NavLink>
        <NavLink to="/rules">Rules</NavLink>
        <NavLink to="/scores">Scores</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/register">Register</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;