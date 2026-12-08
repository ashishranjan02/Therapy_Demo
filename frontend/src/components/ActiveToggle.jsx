import toast from 'react-hot-toast';
import api from '../api';
import { errMsg } from '../constants';

export default function ActiveToggle({ user, onChanged }) {
  const toggle = async () => {
    try {
      await api.patch(`/admin/users/${user.id}/active`, { isActive: !user.isActive });
      toast.success(user.isActive ? 'Account deactivated' : 'Account activated');
      onChanged();
    } catch (err) {
      toast.error(errMsg(err));
    }
  };
  return (
    <button className={user.isActive ? 'btn-danger' : 'btn-ghost'} onClick={toggle}>
      {user.isActive ? 'Deactivate' : 'Activate'}
    </button>
  );
}
