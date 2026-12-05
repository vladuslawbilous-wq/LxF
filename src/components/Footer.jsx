import { Link } from 'react-router-dom';
import lfLogo from '../assets/lf-logo.png';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Колонка 1: Брендова емблема */}
          <div className="footer-col footer-brand-col">
            <Link
              to="/"
              className="footer-emblem"
              aria-label="Lagom × Forma — На головну"
            >
              <img
                src={lfLogo}
                alt="Логотип Lagom × Forma"
                className="footer-emblem-img"
              />
            </Link>
            <p className="footer-tagline">
              Чоловічий простір та культура стрижки у двох локаціях Івано-Франківська.
            </p>
          </div>

          {/* Колонка 2: Швидкі кнопки запису по локаціях */}
          <div className="footer-col footer-actions-col">
            <Link to="/booking?branch=forma" className="footer-store-btn">
              <span className="store-btn-sub">Онлайн-запис · Угорники</span>
              <span className="store-btn-main">FORMA BARBERSHOP</span>
            </Link>

            <Link to="/booking?branch=lagom" className="footer-store-btn">
              <span className="store-btn-sub">Онлайн-запис · Каскад</span>
              <span className="store-btn-main">LAGOM BARBERSHOP</span>
            </Link>
          </div>

          {/* Колонка 3: Вертикальні соцмережі */}
          <div className="footer-col footer-socials-col" aria-label="Соціальні мережі">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>

            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="footer-social-link"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 5L2 12.5l7 2.5M21 5l-2.5 15L9 15M21 5L9 15m0 0v5l3.5-3" />
              </svg>
            </a>
          </div>

          {/* Колонка 4: Навігація капсом як у референсі */}
          <nav className="footer-col footer-nav-col" aria-label="Навігація у підвалі">
            <Link to="/">ГОЛОВНА</Link>
            <Link to="/services">ПОСЛУГИ</Link>
            <Link to="/barbers">МАЙСТРИ</Link>
            <Link to="/faq">ЧАСТІ ЗАПИТАННЯ</Link>
            <Link to="/booking">ОНЛАЙН-ЗАПИС</Link>
            <Link to="/contacts">КОНТАКТИ</Link>
          </nav>
        </div>

        {/* Нижній центрований блок */}
        <div className="footer-bottom">
          <p className="footer-copy">
            Lagom × Forma © {year} <Link to="/faq">часті запитання</Link> та{' '}
            <Link to="/contacts">локації й контакти</Link>
          </p>
          <p className="footer-legal">
            Угорники · Каскад — попередній запис онлайн або за телефоном обраного барбершопу.
          </p>
        </div>
      </div>
    </footer>
  );
}