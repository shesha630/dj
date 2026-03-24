import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer', otp: '' });
  const [step, setStep] = useState(1);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/register', form);
      setMsg(`Demo OTP: ${data.otpCode}`);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const verify = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/verify-otp', { email: form.email, otp: form.otp });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
    }
  };

  return (
    <form className="form" onSubmit={step === 1 ? register : verify}>
      <h2>Register</h2>
      {step === 1 ? (
        <>
          <input placeholder="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input type="email" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="customer">Customer</option>
            <option value="dj">DJ</option>
          </select>
        </>
      ) : (
        <input placeholder="Enter OTP" required value={form.otp} onChange={(e) => setForm({ ...form, otp: e.target.value })} />
      )}
      {msg && <p className="success">{msg}</p>}
      {error && <p className="error">{error}</p>}
      <button className="btn btn-primary" type="submit">{step === 1 ? 'Register' : 'Verify OTP'}</button>
    </form>
  );
}

export default RegisterPage;
