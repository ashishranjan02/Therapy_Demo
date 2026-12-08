import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../constants';

// One profile page for all three roles. Credentials (email, role) are read-only.
export default function ProfileForm() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone || '',
    specialization: user.profile?.specialization || '',
    experience: user.profile?.experience ?? 0,
    bio: user.profile?.bio || '',
    currentPassword: '',
    newPassword: '',
  });
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = { name: form.name, phone: form.phone };
      if (user.role === 'consultant') Object.assign(body, { specialization: form.specialization, experience: form.experience, bio: form.bio });
      if (form.newPassword) Object.assign(body, { currentPassword: form.currentPassword, newPassword: form.newPassword });
      const res = await api.patch('/auth/me', body);
      setUser(res.data);
      setForm({ ...form, currentPassword: '', newPassword: '' });
      toast.success('Profile saved');
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-3xl font-medium">Your profile</h1>
      <form onSubmit={submit} className="panel space-y-5 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="email">Email (login)</label>
            <input id="email" className="input bg-mist" value={user.email} disabled />
          </div>
          <div>
            <label className="label" htmlFor="role">Role</label>
            <input id="role" className="input bg-mist capitalize" value={user.role} disabled />
          </div>
          <div>
            <label className="label" htmlFor="name">Full name</label>
            <input id="name" className="input" value={form.name} onChange={set('name')} required />
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone</label>
            <input id="phone" className="input" value={form.phone} onChange={set('phone')} />
          </div>
        </div>

        {user.role === 'consultant' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="spec">Specialization</label>
              <input id="spec" className="input" value={form.specialization} onChange={set('specialization')} />
            </div>
            <div>
              <label className="label" htmlFor="exp">Years of experience</label>
              <input id="exp" type="number" min="0" className="input" value={form.experience} onChange={set('experience')} />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="bio">About you</label>
              <textarea id="bio" rows="3" className="input" value={form.bio} onChange={set('bio')} />
            </div>
          </div>
        )}

        <fieldset className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-medium">Change password (optional)</legend>
          <div>
            <label className="label" htmlFor="cur">Current password</label>
            <input id="cur" type="password" className="input" value={form.currentPassword} onChange={set('currentPassword')} autoComplete="current-password" />
          </div>
          <div>
            <label className="label" htmlFor="new">New password</label>
            <input id="new" type="password" className="input" value={form.newPassword} onChange={set('newPassword')} autoComplete="new-password" />
          </div>
        </fieldset>

        <button className="btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
      </form>
    </div>
  );
}
