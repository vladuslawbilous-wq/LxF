import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BARBERS, LOCATIONS } from '../data/lagomData';

export default function BarbersPage() {
  const [selectedLocation, setSelectedLocation] = useState('all');

  const filteredBarbers =
    selectedLocation === 'all'
      ? BARBERS
      : BARBERS.filter((barber) => barber.locationId === selectedLocation);

  const getLocationName = (locationId) =>
    LOCATIONS.find((loc) => loc.id === locationId)?.shortName || '';

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Команда</span>
        <h1 className="section-title">Наші барбери</h1>
        <p className="section-subtitle">
          Відфільтруйте майстрів за локацією — FORMA в Угорниках або LAGOM на Каскаді.
        </p>

        <div className="filter-bar">
          <button
            type="button"
            className={`filter-btn ${selectedLocation === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedLocation('all')}
          >
            Усі локації
          </button>
          {LOCATIONS.map((loc) => (
            <button
              key={loc.id}
              type="button"
              className={`filter-btn ${selectedLocation === loc.id ? 'active' : ''}`}
              onClick={() => setSelectedLocation(loc.id)}
            >
              {loc.shortName}
            </button>
          ))}
        </div>

        <div className="grid-2">
          {filteredBarbers.map((barber) => (
            <div key={barber.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '12px',
                }}
              >
                <span className="badge">{getLocationName(barber.locationId)}</span>
                <span className="muted" style={{ fontSize: '0.85rem' }}>
                  {barber.role}
                </span>
              </div>

              <h3 style={{ marginBottom: '6px' }}>{barber.name}</h3>
              <p
                style={{
                  color: 'var(--accent)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  marginBottom: '10px',
                }}
              >
                {barber.specialty}
              </p>
              <p className="muted" style={{ fontSize: '0.93rem', marginBottom: '18px' }}>
                {barber.bio}
              </p>

              <Link
                to={`/booking?location=${barber.locationId}&barber=${barber.id}`}
                className="btn btn-primary btn-sm"
              >
                Записатися до майстра
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}