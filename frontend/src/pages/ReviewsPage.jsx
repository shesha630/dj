import { useState } from 'react';
import api from '../api/client';

function ReviewsPage() {
  const [form, setForm] = useState({ bookingId: '', djId: '', rating: 5, comment: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const { data } = await api.post('/reviews', {
        bookingId: Number(form.bookingId),
        djId: Number(form.djId),
        rating: Number(form.rating),
        comment: form.comment
      });
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Review submission failed');
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Rate Your DJ</h2>
      <input type="number" required placeholder="Booking ID" value={form.bookingId} onChange={(e) => setForm({ ...form, bookingId: e.target.value })} />
      <input type="number" required placeholder="DJ ID" value={form.djId} onChange={(e) => setForm({ ...form, djId: e.target.value })} />
      <input type="number" min="1" max="5" required placeholder="Rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
      <textarea required placeholder="Comment" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} />
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <button className="btn btn-primary" type="submit">Submit Review</button>
    </form>
  );
}

export default ReviewsPage;
