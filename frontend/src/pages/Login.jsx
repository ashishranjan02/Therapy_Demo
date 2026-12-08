import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { errMsg, homeFor } from '../constants';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from;
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={from || homeFor(user.role)} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const u = await login(form.email, form.password);
      navigate(from || homeFor(u.role), { replace: true }); // back to the booking they started
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Welcome back" footer={<>New here? <Link className="font-medium text-leaf" to="/register" state={{ from }}>Create an account</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required autoComplete="email" />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input id="password" type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required autoComplete="current-password" />
        </div>
        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
      </form>
      <div className="mt-6 rounded-md bg-mist p-3 text-xs text-ink/70">
        <p className="font-medium">Demo logins</p>
        <p>admin@demo.com / Admin@123</p>
        <p>anita@demo.com / Consult@123</p>
        <p>riya@demo.com / Customer@123</p>
      </div>
    </AuthShell>
  );
}

export function AuthShell({ title, children, footer }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-6 block text-center font-display text-3xl font-semibold text-leaf-dark">Stillroom</Link>
        <div className="panel p-6">
          <h1 className="mb-5 text-2xl font-medium">{title}</h1>
          {children}
        </div>
        <p className="mt-4 text-center text-sm text-ink/70">{footer}</p>
      </div>
    </div>
  );
}
