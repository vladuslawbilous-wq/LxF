import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BARBERS, BRAND, LOCATIONS, SERVICES, TIME_SLOTS, formatPrice } from '../data/lagomData';
export default function BookingPage() {
  const [searchParams] = useSearchParams();

  const initialLocation = LOCATIONS.some((l) => l.id === searchParams.get('location'))
    ? searchParams.get('location')
    : LOCATIONS[0].id;

  const initialService = SERVICES.some((s) => s.id === searchParams.get('service'))
    ? searchParams.get('service')
    : SERVICES[0].id;

  const [locationId, setLocationId] = useState(initialLocation);
  const [serviceId, setServiceId] = useState(initialService);
  const [barberId, setBarberId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const locationBarbers = BARBERS.filter((b) => b.locationId === locationId);

  useEffect(() => {
    const paramBarber = searchParams.get('barber');
    const matchingBarber = BARBERS.find(
      (b) => b.id === paramBarber && b.locationId === locationId
    );
    if (matchingBarber) {
      setBarberId(matchingBarber.id);
    } else if (locationBarbers.length > 0) {
      setBarberId(locationBarbers[0].id);
    } else {
      setBarberId('');
    }
  }, [locationId, searchParams]);

  const selectedLocation = LOCATIONS.find((l) => l.id === locationId);
  const selectedService = SERVICES.find((s) => s.id === serviceId);
  const selectedBarber = BARBERS.find((b) => b.id === barberId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;

    setConfirmedBooking({
      location: selectedLocation?.title,
      service: selectedService?.title,
      price: selectedService?.price,
      barber: selectedBarber?.name || 'Будь-який вільний майстер',
      date: date || 'Найближчий доступний день',
      timeSlot,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
    });
  };

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: '1px solid var(--border-strong)',
    backgroundColor: 'var(--bg-elevated)',
    marginTop: '6px',
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '780px' }}>
        <span className="eyebrow">Запис на візит</span>
        <h1 className="section-title">Онлайн-запис у LAGOM × FORMA</h1>
        <p className="section-subtitle">
          Оберіть локацію, послугу, майстра та зручний час. За потреби ви також можете
          зателефонувати напряму у вибрану філію.
        </p>

        {confirmedBooking ? (
          <div className="card" style={{ borderColor: 'var(--accent)' }}>
            <span className="badge" style={{ marginBottom: '12px' }}>
              Запит сформовано
            </span>
            <h2 style={{ marginBottom: '14px' }}>Дякуємо, {confirmedBooking.clientName}!</h2>
            <p className="muted" style={{ marginBottom: '18px' }}>
              Деталі вашого запису зафіксовано у формі (демо-стан фронтенду — для фінального
              підтвердження можна підключити CRM/віджет або підтвердити за телефоном):
            </p>
            <div style={{ display: 'grid', gap: '8px', marginBottom: '22px' }}>
              <div>
                <strong>Локація:</strong> {confirmedBooking.location}
              </div>
              <div>
                <strong>Послуга:</strong> {confirmedBooking.service} ({confirmedBooking.price} грн)
              </div>
              <div>
                <strong>Майстер:</strong> {confirmedBooking.barber}
              </div>
              <div>
                <strong>Дата та час:</strong> {confirmedBooking.date} о {confirmedBooking.timeSlot}
              </div>
              <div>
                <strong>Телефон:</strong> {confirmedBooking.clientPhone}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setConfirmedBooking(null)}
            >
              Змінити параметри запису
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card" style={{ display: 'grid', gap: '18px' }}>
            <div>
              <label style={{ fontWeight: 600, display: 'block' }}>Локація</label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '8px' }}>
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    className={`filter-btn ${locationId === loc.id ? 'active' : ''}`}
                    onClick={() => setLocationId(loc.id)}
                  >
                    {loc.title}
                  </button>
                ))}
              </div>
            </div>

{SERVICES.map((s) => (
  <option key={s.id} value={s.id}>
    {s.title} — {formatPrice(s.price)} ({s.duration})
  </option>
))}
            <div className="grid-2">
              <div>
                <label htmlFor="service-select" style={{ fontWeight: 600 }}>
                  Послуга
                </label>
                <select
                  id="service-select"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  style={inputStyle}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} —{' '}
                      {typeof s.price === 'number' || /^\d+$/.test(String(s.price).trim())
                        ? `${s.price} грн`
                        : s.price}{' '}
                      ({s.duration})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="barber-select" style={{ fontWeight: 600 }}>
                  Майстер
                </label>
                <select
                  id="barber-select"
                  value={barberId}
                  onChange={(e) => setBarberId(e.target.value)}
                  style={inputStyle}
                >
                  {locationBarbers.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div>
                <label htmlFor="date-input" style={{ fontWeight: 600 }}>
                  Дата
                </label>
                <input
                  id="date-input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="time-select" style={{ fontWeight: 600 }}>
                  Час
                </label>
                <select
                  id="time-select"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  style={inputStyle}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-2">
              <div>
                <label htmlFor="client-name" style={{ fontWeight: 600 }}>
                  Ваше ім'я *
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  placeholder="Наприклад, Олександр"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div>
                <label htmlFor="client-phone" style={{ fontWeight: 600 }}>
                  Номер телефону *
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  required
                  placeholder="+380 XX XXX XX XX"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                paddingTop: '12px',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div>
                <span className="muted" style={{ fontSize: '0.88rem' }}>
                  Орієнтовна вартість:{' '}
                </span>
                <span className="price-tag">{selectedService?.price} грн</span>
              </div>

              <button type="submit" className="btn btn-primary">
                Підтвердити запис
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}