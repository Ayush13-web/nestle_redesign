import { useState } from "react";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <h2 className="logo">Nestlé</h2>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="#">Products</a>
        <a href="#">Nutrition</a>
        <a href="#">Sustainability</a>
        <a href="#">Careers</a>
      </nav>

      <div className="nav-actions">
        <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀" : "🌙"}
        </button>

        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>
    </header>
  );
}

export default Navbar;

