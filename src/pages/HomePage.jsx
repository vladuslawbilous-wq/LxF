import { Link } from 'react-router-dom';
import './HomePage.css';
import heroBg from '../assets/fon.jpg';
import lfLogo from '../assets/lf-logo.png';
import FaqSection from '../components/FaqSection';
import { BRAND, LOCATIONS, POPULAR_SERVICES, formatPrice } from '../data/lagomData';

export default function HomePage() {
  return (
    <>
      <section
        className="hero"
        style={{
          '--hero-bg-image': `url(${heroBg})`,
        }}
      >
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Мережа барбершопів · {BRAND.instagramHandle}</span>
            <h1 className="hero-title">
              <span>LAGOM × FORMA</span> — чітка форма та спокійний сервіс
            </h1>
            <p className="hero-subtitle">
              Дві локації поруч із тобою: <strong>FORMA</strong> в Угорниках на Героїв Миколаєва 129a та{' '}
              <strong>LAGOM</strong> на Каскаді на Європейській 3. Продумані стрижки, борода та
              комфорт без зайвого шуму.
            </p>
            <div className="hero-actions">
              <Link to="/booking" className="btn btn-primary">
                Записатися онлайн
              </Link>
              <Link to="/services" className="btn btn-secondary">
                Переглянути прайс
              </Link>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="hero-logo-wrap" aria-label="Lagom × Forma">
            <img
              src={lfLogo}
              alt="Логотип Lagom × Forma"
              className="hero-logo-img"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Наші простори</span>
              <h2 className="section-title">Оберіть зручну локацію</h2>
              <p className="section-subtitle">
                Обидві точки працюють в єдиних стандартах якості — вибирайте найближчу до вашого
                маршруту.
              </p>
            </div>
            <Link to="/contacts" className="btn btn-secondary btn-sm">
              Усі контакти
            </Link>
          </div>

          <div className="grid-2">
            {LOCATIONS.map((loc) => (
              <div key={loc.id} className="card">
                <div className="location-card-top">
                  <h3>{loc.title}</h3>
                  <span className="badge">{loc.district}</span>
                </div>
                <p className="muted">{loc.description}</p>
                <p className="location-meta">
                  <strong>Адреса:</strong> {loc.address}
                </p>
                <p className="location-meta">
                  <strong>Графік:</strong> {loc.hours}
                </p>
                <p className="location-meta">
                  <strong>Телефон:</strong>{' '}
                  <a href={`tel:${loc.phone}`} className="footer-link-accent">
                    {loc.phoneDisplay}
                  </a>
                </p>

                <div className="location-actions">
                  <Link
                    to={`/booking?location=${loc.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    Записатися сюди
                  </Link>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    Карта
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Послуги</span>
              <h2 className="section-title">Популярні позиції</h2>
            </div>
            <Link to="/services" className="btn btn-secondary btn-sm">
              Повний прайс
            </Link>
          </div>

          <div className="grid-3">
            {POPULAR_SERVICES.map((service) => (
              <div key={service.id} className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                  }}
                >
                  <span className="badge">{service.category}</span>
                  <span className="price-tag">{formatPrice(service.price)}</span>
                </div>
                <h3 style={{ marginBottom: '8px' }}>{service.title}</h3>
                <p className="muted" style={{ fontSize: '0.92rem', marginBottom: '14px' }}>
                  {service.description}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <span className="muted" style={{ fontSize: '0.86rem' }}>
                    {service.duration}
                  </span>
                  <Link
                    to={`/booking?service=${service.id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    Обрати
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}