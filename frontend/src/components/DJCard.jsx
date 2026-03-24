import { Link } from 'react-router-dom';

function DJCard({ dj }) {
  return (
    <article className="card">
      <img src={(dj.media_urls || '').split(',')[0] || 'https://images.unsplash.com/photo-1571266028243-d220c9f3f6eb?auto=format&fit=crop&w=800&q=80'} alt={dj.stage_name} />
      <h3>{dj.stage_name}</h3>
      <p>{dj.location}</p>
      <p>Genre: {dj.genres || 'Mixed'}</p>
      <p>Price: Rs. {dj.base_price}</p>
      <p>Rating: {Number(dj.avg_rating || 0).toFixed(1)}</p>
      <Link to={`/dj/${dj.id}`} className="btn btn-primary">View Profile</Link>
    </article>
  );
}

export default DJCard;
