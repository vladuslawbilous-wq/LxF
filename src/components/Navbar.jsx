import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={closeMenu}>
          LAGOM <span className="amp">×</span> FORMA
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={closeMenu}>
            Головна
          </NavLink>
          <NavLink to="/services" className="nav-link" onClick={closeMenu}>
            Послуги та прайс
          </NavLink>
          <NavLink to="/barbers" className="nav-link" onClick={closeMenu}>
            Барбери
          </NavLink>
          <NavLink to="/contacts" className="nav-link" onClick={closeMenu}>
            Локації та контакти
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/booking" className="btn btn-primary btn-sm" onClick={closeMenu}>
            Записатися
          </Link>
          <button
            type="button"
            className="burger-btn"
            aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}