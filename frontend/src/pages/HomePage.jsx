import { useEffect, useState } from 'react';
import api from '../api/client';
import DJCard from '../components/DJCard';
import FilterBar from '../components/FilterBar';

function HomePage() {
  const [djs, setDjs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ location: '', genre: '', minPrice: '', maxPrice: '', minRating: '' });

  const fetchDjs = async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));
      const { data } = await api.get('/djs', { params });
      setDjs(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load DJs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDjs();
  }, []);

  const handleChange = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <section>
      <h1>Find the Right DJ for Every Event</h1>
      <FilterBar filters={filters} onChange={handleChange} onSearch={fetchDjs} />
      {loading && <p>Loading DJs...</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">{djs.map((dj) => <DJCard key={dj.id} dj={dj} />)}</div>
    </section>
  );
}

export default HomePage;
