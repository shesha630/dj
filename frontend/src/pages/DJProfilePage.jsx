import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';

function DJProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ eventType: 'party', eventDate: '', startTime: '', endTime: '', venue: '', notes: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const submitBooking = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    try {
      const { data } = await api.post('/bookings', { ...form, djId: Number(id) });
      setMsg(`Booking requested. ID: ${data.bookingId}`);
      navigate(`/payment/${data.bookingId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <section>
      <h2>Book DJ #{id}</h2>
      <form className="form" onSubmit={submitBooking}>
        <select value={form.eventType} onChange={(e) => setForm({ ...form, eventType: e.target.value })}>
          <option value="wedding">Wedding</option>
          <option value="party">Party</option>
          <option value="corporate">Corporate</option>
        </select>
        <input type="date" required value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} />
        <input type="time" required value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
        <input type="time" required value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
        <input placeholder="Venue" required value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} />
        <textarea placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        {msg && <p className="success">{msg}</p>}
        {error && <p className="error">{error}</p>}
        <button className="btn btn-primary" type="submit">Confirm Slot</button>
      </form>
    </section>
  );
}

export default DJProfilePage;
