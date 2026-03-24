import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';

function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/bookings/my');
        setBookings(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not fetch bookings');
      }
    };
    load();
  }, []);

  return (
    <section>
      <h2>My Bookings</h2>
      {error && <p className="error">{error}</p>}
      <div className="list">
        {bookings.map((booking) => (
          <div className="list-item" key={booking.id}>
            <p>{booking.stage_name} - {booking.event_type}</p>
            <p>{booking.event_date} {booking.start_time} - {booking.end_time}</p>
            <p>Status: {booking.status}</p>
            <Link className="btn" to={`/payment/${booking.id}`}>Pay</Link>
          </div>
        ))}
      </div>
      <Link to="/reviews" className="btn btn-primary">Give Review</Link>
    </section>
  );
}

export default BookingsPage;
