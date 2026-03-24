import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';

function PaymentPage() {
  const { bookingId } = useParams();
  const [form, setForm] = useState({ amount: '', paymentType: 'advance', simulateFailure: false });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/payments', { ...form, bookingId: Number(bookingId), amount: Number(form.amount) });
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.reason || err.response?.data?.message || 'Payment failed');
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Payment for Booking #{bookingId}</h2>
      <input type="number" placeholder="Amount" required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
      <select value={form.paymentType} onChange={(e) => setForm({ ...form, paymentType: e.target.value })}>
        <option value="advance">Advance</option>
        <option value="full">Full</option>
      </select>
      <label>
        <input type="checkbox" checked={form.simulateFailure} onChange={(e) => setForm({ ...form, simulateFailure: e.target.checked })} /> Simulate failure
      </label>
      {result && <p className="success">Success: {result.transactionId}</p>}
      {error && <p className="error">{error}</p>}
      <button className="btn btn-primary" type="submit">Pay Now</button>
    </form>
  );
}

export default PaymentPage;
