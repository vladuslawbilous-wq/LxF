import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import heroBg from '../assets/fon.jpg';
import lfLogo from '../assets/lf-logo.png';
import FaqSection from '../components/FaqSection';
import { BRAND, LOCATIONS, POPULAR_SERVICES, formatPrice } from '../data/lagomData';

const VISIT_STEPS = [
  {
    step: '01',
    tab: 'Консультація',
    title: 'Підбираємо форму під вас',
    description:
      'Дивимося на форму голови, напрямок росту волосся і те, скільки часу ти готовий витрачати на укладку щодня. Жодних шаблонів «як усім».',
    tag: '5–10 хв на старті',
  },
  {
    step: '02',
    tab: 'Атмосфера і чистота',
    title: 'Спокійний темп без конвеєра',
    description:
      'Стерильний інструмент, чіткі переходи й увага до дрібниць. Можна просто видихнути після робочого дня, попити каву і не поспішати.',
    tag: 'Стерильно · Без шуму',
  },
  {
    step: '03',
    tab: 'Локації та запис',
    title: 'Дві точки під твій маршрут',
    description:
      'FORMA в Угорниках або LAGOM на Каскаді — єдиний рівень сервісу й запис за кілька кліків, щоб не чекати в черзі.',
    tag: 'Онлайн-запис 24/7',
  },
];

function useInView(options = { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.unobserve(entry.target);
      }
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}

function LocationCard({ loc, index }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      style={{ '--anim-delay': `${index * 75}ms` }}
      className={`card anim-card ${inView ? 'is-inview' : ''}`}
    >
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
        <Link to={`/booking?location=${loc.id}`} className="btn btn-primary btn-sm">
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
  );
}

function PopularServiceCard({ service, index }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      style={{ '--anim-delay': `${index * 65}ms` }}
      className={`card anim-card ${inView ? 'is-inview' : ''}`}
    >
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
        <Link to={`/booking?service=${service.id}`} className="btn btn-secondary btn-sm">
          Обрати
        </Link>
      </div>
    </div>
  );
}

function VisitStepsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = VISIT_STEPS[activeIndex];

  return (
    <div className="card visit-showcase">
      <div className="visit-tabs" role="tablist" aria-label="Етапи візиту">
        {VISIT_STEPS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`btn btn-sm visit-tab-btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
            >
              <span>{item.step}</span>
              <span>{item.tab}</span>
            </button>
          );
        })}
      </div>

      <div key={current.step} className="visit-panel">
        <div className="visit-step-num" aria-hidden="true">
          {current.step}
        </div>
        <div className="visit-panel-content">
          <span className="badge" style={{ marginBottom: '10px', display: 'inline-block' }}>
            {current.tag}
          </span>
          <h3 style={{ marginBottom: '8px' }}>{current.title}</h3>
          <p className="muted" style={{ marginBottom: '16px', maxWidth: '62ch' }}>
            {current.description}
          </p>
          <Link to="/booking" className="btn btn-primary btn-sm">
            Записатися на візит
          </Link>
        </div>
      </div>
    </div>
  );
}

function VisitStepsReveal() {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      style={{ '--anim-delay': '60ms' }}
      className={`anim-block ${inView ? 'is-inview' : ''}`}
    >
      <VisitStepsShowcase />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* СЕКЦІЯ 1: Головний банер (Hero) — логотип, заголовок та основні кнопки */}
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

      {/* СЕКЦІЯ 2: Вибір локації — картки закладів з адресами, графіком і записом */}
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
            {LOCATIONS.map((loc, idx) => (
              <LocationCard key={loc.id} loc={loc} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* СЕКЦІЯ 3: Популярні позиції — картки топових послуг, ціни, тривалість та вибір */}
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
            {POPULAR_SERVICES.map((service, idx) => (
              <PopularServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* СЕКЦІЯ 4: Як проходить ваш візит — інтерактивні етапи візиту */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Підхід до роботи</span>
              <h2 className="section-title">Як проходить ваш візит</h2>
              <p className="section-subtitle">
                Клікни на етап, щоб подивитися, як ми працюємо від першої хвилини до фінального
                штриху.
              </p>
            </div>
          </div>

          <VisitStepsReveal />
        </div>
      </section>

      {/* СЕКЦІЯ 5: Часті запитання (FAQ) */}
      <FaqSection />
    </>
  );
}