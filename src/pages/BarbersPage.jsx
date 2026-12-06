import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BARBERS, LOCATIONS } from '../data/lagomData';
import './BarbersPage.css';

const locationLabels = Object.fromEntries(
  (LOCATIONS || []).map((loc) => [loc.id, loc.shortName || loc.title || loc.id])
);

const FILTERS = [
  { id: 'all', label: 'Усі майстри' },
  { id: 'forma', label: locationLabels.forma || 'FORMA · Угорники' },
  { id: 'lagom', label: locationLabels.lagom || 'LAGOM · Каскад' },
];

function getBarberLocations(barber) {
  if (Array.isArray(barber.locationIds) && barber.locationIds.length > 0) {
    return barber.locationIds;
  }
  return barber.locationId ? [barber.locationId] : [];
}

export default function BarbersPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleBarbers = useMemo(() => {
    if (activeFilter === 'all') return BARBERS;
    return BARBERS.filter((barber) =>
      getBarberLocations(barber).includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section className="barbers-page" id="barbers">
      <div className="barbers-container">
        <h1 className="barbers-title">Наші майстри</h1>

        <div className="barbers-filters">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`barbers-filter-btn ${activeFilter === filter.id ? 'is-active' : ''}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="barbers-grid">
          {visibleBarbers.map((barber) => {
            const barberLocations = getBarberLocations(barber);
            const locationText =
              barberLocations.length > 1
                ? barberLocations.map((id) => locationLabels[id] || id).join(' · ')
                : locationLabels[barberLocations[0]] || barber.location || '';

            return (
              <article className="barber-card" key={barber.id}>
                {barber.photo && (
                  <div className="barber-photo-wrap">
                    <img
                      src={barber.photo}
                      alt={barber.name}
                      className="barber-photo"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="barber-body">
                  {barber.role && (
                    <span className="barber-badge">{barber.role}</span>
                  )}

                  <h2 className="barber-name">{barber.name}</h2>

                  {locationText && (
                    <p className="barber-location">{locationText}</p>
                  )}

                  {barber.specialty && (
                    <p className="barber-specialty">{barber.specialty}</p>
                  )}

                  {barber.bio && (
                    <p className="barber-bio">{barber.bio}</p>
                  )}

                  <Link
                    to="/booking"
                    state={{
                      barberId: barber.id,
                      barberName: barber.name,
                      locationId: barberLocations[0] || '',
                      locationIds: barberLocations,
                    }}
                    className="barber-btn"
                  >
                    Записатися
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}