import { useState } from 'react';
import api from '../api/client';

function AdminPage() {
  const [stats, setStats] = useState(null);
  const [bookingId, setBookingId] = useState('');
  const [status, setStatus] = useState('confirmed');
  const [message, setMessage] = useState('');

  const load = async () => {
    const { data } = await api.get('/admin/dashboard');
    setStats(data);
  };

  const update = async () => {
    const { data } = await api.patch(`/admin/bookings/${bookingId}/status`, { status });
    setMessage(data.message);
  };

  return (
    <section>
      <h2>Admin Panel</h2>
      <button className="btn btn-primary" onClick={load}>Load Dashboard Stats</button>
      {stats && (
        <div className="list-item">
          <p>Users: {stats.users}</p>
          <p>DJs: {stats.djs}</p>
          <p>Bookings: {stats.bookings}</p>
          <p>Reviews: {stats.reviews}</p>
        </div>
      )}
      <div className="form">
        <h3>Update Booking Status</h3>
        <input placeholder="Booking ID" value={bookingId} onChange={(e) => setBookingId(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="requested">Requested</option>
          <option value="confirmed">Confirmed</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <button className="btn" onClick={update}>Update</button>
      </div>
      {message && <p className="success">{message}</p>}
    </section>
  );
}

export default AdminPage;
