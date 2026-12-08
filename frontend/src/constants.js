export const STATUSES = ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'];

export const STATUS_LABEL = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  'in-progress': 'In progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const homeFor = (role) =>
  role === 'admin' ? '/admin' : role === 'consultant' ? '/consultant' : '/my-bookings';

export const errMsg = (err) => err?.response?.data?.message || 'Something went wrong. Please try again.';

export const fmtDate = (d) =>
  new Date(`${d}T00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

export const todayStr = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time

export const initials = (name = '') =>
  name.replace(/^Dr\.?\s+/i, '').split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
