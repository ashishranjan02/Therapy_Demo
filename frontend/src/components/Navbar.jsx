import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { homeFor } from '../constants';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const link = ({ isActive }) => `text-sm ${isActive ? 'font-semibold text-leaf' : 'text-ink/70 hover:text-ink'}`;

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="font-display text-2xl font-semibold text-leaf-dark">Stillroom</Link>
        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={link}>Therapists</NavLink>
          {user?.role === 'customer' && (
            <>
              <NavLink to="/my-bookings" className={link}>My bookings</NavLink>
              <NavLink to="/profile" className={link}>Profile</NavLink>
            </>
          )}
          {user && user.role !== 'customer' && <NavLink to={homeFor(user.role)} className={link}>Open dashboard</NavLink>}
          {user ? (
            <button className="btn-ghost" onClick={() => { logout(); navigate('/'); }}>Log out</button>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Log in</Link>
              <Link to="/register" className="btn-primary">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
