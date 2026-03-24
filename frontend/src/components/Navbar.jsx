import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <Link to="/" className="brand">BeatBook</Link>
      <nav>
        <NavLink to="/">Discover</NavLink>
        {user && <NavLink to="/bookings">My Bookings</NavLink>}
        {user && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="actions">
        {!user ? (
          <>
            <Link to="/login" className="btn">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        ) : (
          <>
            <span className="welcome">Hi, {user.name}</span>
            <button className="btn" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
