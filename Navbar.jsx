import { NavLink } from "react-router-dom";

export default function Navbar({ theme, onToggleTheme }) {
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <span className="brand">Skyline Weather</span>
      <nav aria-label="Main navigation">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </nav>
      <button
        type="button"
        className="btn ghost"
        onClick={onToggleTheme}
        aria-pressed={theme === "dark"}
      >
        {theme === "dark" ? "Light mode" : "Dark mode"}
      </button>
    </header>
  );
}
