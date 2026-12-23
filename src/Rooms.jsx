import {useEffect, useState} from 'react';

function formatDisplayDate(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export default function Rooms({onBookRoom}) {
  const [date, setDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((r) => {
        if (!r.ok) throw new Error('Không tải được danh sách phòng');
        return r.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [date]);

  if (loading) return <p className="status-text">Đang tải danh sách phòng...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section>
      <div className="date-filter">
        <label className="date-pill">
          <span>Ngày: {formatDisplayDate(date)}</span>
          <input
            type="date"
            aria-label="Chọn ngày xem phòng"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="date-hidden-input"
          />
        </label>
      </div>
      <div className="card-grid">
        {rooms.map((room) => {
          const slots = room.bookedSlots || [];
          return (
            <article key={room.id} className="card">
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>
              <p className="card-meta">
                {slots.length === 0
                  ? 'Còn trống cả ngày'
                  : slots.map((s) => `${s.startTime}–${s.endTime} đã đặt`).join(', ')}
              </p>
              <div className="card-actions">
                <button type="button" className="btn-primary" onClick={() => onBookRoom(room.id)}>
                  Đặt phòng này
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
