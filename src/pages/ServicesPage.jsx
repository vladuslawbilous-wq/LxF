import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, LOCATIONS, SERVICES, formatPrice } from '../data/lagomData';
import './ServicesPage.css';

const CATEGORIES = ['Усі', 'Стрижки', 'Борода', 'Комплекси', 'Догляд'];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('Усі');

  const filteredServices =
    selectedCategory === 'Усі'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Прайс-лист</span>
        <h1 className="section-title">Послуги та вартість</h1>
        <p className="section-subtitle">
          Вказано стартову вартість («від»). Оберіть позицію та перейдіть до онлайн-запису.
        </p>

        <div className="filter-bar">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="price-list-grid">
          {filteredServices.map((service) => (
            <div key={service.id} className="price-row-card">
              <div className="price-row-left">
                <div className="price-row-top">
                  <span className="price-row-title">{service.title}</span>
                  <span className="price-row-cat">{service.category}</span>
                </div>
                <p className="price-row-desc">{service.description}</p>
              </div>

              <div className="price-row-right">
                <div className="price-row-meta">
                  <span className="price-row-amount">{formatPrice(service.price)}</span>
                  <span className="price-row-duration">{service.duration}</span>
                </div>
                <Link
                  to={`/booking?service=${service.id}`}
                  className="price-row-btn"
                >
                  Обрати
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}