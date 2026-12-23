import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import MyBookings from './MyBookings.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

const TITLES = {
  book: 'Đặt phòng họp',
  rooms: 'Phòng họp',
  my: 'Lịch của tôi',
};

function App() {
  const [screen, setScreen] = useState('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState('1');

  const handleBookRoom = (roomId) => {
    if (roomId) setSelectedRoomId(String(roomId));
    setScreen('book');
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="top-nav" aria-label="Điều hướng chính">
            <button
              type="button"
              className={screen === 'book' ? 'nav-link active' : 'nav-link'}
              onClick={() => setScreen('book')}
            >
              Đặt phòng
            </button>
            <button
              type="button"
              className={screen === 'rooms' ? 'nav-link active' : 'nav-link'}
              onClick={() => setScreen('rooms')}
            >
              Phòng họp
            </button>
            <button
              type="button"
              className={screen === 'my' ? 'nav-link active' : 'nav-link'}
              onClick={() => setScreen('my')}
            >
              Lịch của tôi
            </button>
          </nav>
        </div>
      </header>
      <main className="main-container">
        <h1 className="page-title">{TITLES[screen]}</h1>
        {screen === 'book' && <BookingForm key={selectedRoomId} initialRoomId={selectedRoomId} />}
        {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
        {screen === 'my' && <MyBookings onBookRoom={() => handleBookRoom()} />}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
