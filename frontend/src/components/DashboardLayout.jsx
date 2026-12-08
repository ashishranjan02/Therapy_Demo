import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { initials } from '../constants';

// Sidebar layout shared by the consultant and admin areas
export default function DashboardLayout({ title, links }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const item = ({ isActive }) =>
    `whitespace-nowrap rounded-md px-3 py-2 text-sm ${isActive ? 'bg-white/15 font-medium text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex shrink-0 flex-col gap-4 bg-leaf-dark p-4 md:w-60">
        <div>
          <p className="font-display text-2xl font-semibold text-white">Stillroom</p>
          <p className="text-sm text-white/60">{title}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={item}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="mt-auto hidden items-center gap-3 border-t border-white/15 pt-4 md:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm font-medium text-white">{initials(user.name)}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{user.name}</p>
            <button className="text-xs text-white/60 hover:text-white" onClick={() => { logout(); navigate('/login'); }}>Log out</button>
          </div>
        </div>
        <button className="self-start text-xs text-white/70 md:hidden" onClick={() => { logout(); navigate('/login'); }}>Log out</button>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8"><Outlet /></main>
    </div>
  );
}
