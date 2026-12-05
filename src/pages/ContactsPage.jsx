import { Link } from 'react-router-dom';
import { BRAND, LOCATIONS } from '../data/lagomData';

export default function ContactsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Контакти та адреси</span>
        <h1 className="section-title">Локації мережі LAGOM × FORMA</h1>
        <p className="section-subtitle">
          Завітайте в <strong>FORMA</strong> в Угорниках або в <strong>LAGOM</strong> на Каскаді,
          зателефонуйте напряму чи напишіть нам у Instagram.
        </p>

        <div className="grid-2" style={{ marginBottom: '28px' }}>
          {LOCATIONS.map((loc) => (
            <div key={loc.id} className="card">
              <span className="badge" style={{ marginBottom: '12px' }}>
                {loc.district}
              </span>
              <h2 style={{ marginBottom: '10px' }}>{loc.title}</h2>
              <p className="muted" style={{ marginBottom: '16px' }}>
                {loc.description}
              </p>

              <p style={{ marginBottom: '8px' }}>
                <strong>Адреса:</strong> {loc.address}
              </p>
              <p style={{ marginBottom: '8px' }}>
                <strong>Графік роботи:</strong> {loc.hours}
              </p>
              <p style={{ marginBottom: '20px' }}>
                <strong>Телефон:</strong>{' '}
                <a href={`tel:${loc.phone}`} className="footer-link-accent">
                  {loc.phoneDisplay}
                </a>
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <Link
                  to={`/booking?location=${loc.id}`}
                  className="btn btn-primary btn-sm"
                >
                  Записатися
                </Link>
                <a href={`tel:${loc.phone}`} className="btn btn-secondary btn-sm">
                  Подзвонити
                </a>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Відкрити на карті
                </a>
              </div>
            </div>
          ))}
        </div>

        <div
          className="card"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h3 style={{ marginBottom: '4px' }}>Слідкуйте за оновленнями мережі</h3>
            <p className="muted" style={{ fontSize: '0.92rem' }}>
              Нові роботи майстрів, графіки та новини — на сторінці {BRAND.instagramHandle}.
            </p>
          </div>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            Перейти в Instagram
          </a>
        </div>
      </div>
    </section>
  );
}