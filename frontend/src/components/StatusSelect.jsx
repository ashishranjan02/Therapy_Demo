import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api';
import { STATUSES, STATUS_LABEL, errMsg } from '../constants';

// Consultant changes a booking's status. The admin sees it on their next refresh (every 10s).
export default function StatusSelect({ booking, onChanged }) {
  const [busy, setBusy] = useState(false);

  const change = async (e) => {
    setBusy(true);
    try {
      await api.patch(`/bookings/${booking._id}/status`, { status: e.target.value });
      toast.success('Status updated');
      onChanged?.();
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <select className="input !w-auto !py-1.5" value={booking.status} onChange={change} disabled={busy} aria-label="Booking status">
      {STATUSES.map((s) => (
        <option key={s} value={s}>{STATUS_LABEL[s]}</option>
      ))}
    </select>
  );
}
