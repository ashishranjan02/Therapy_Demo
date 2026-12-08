import { useCallback, useEffect, useState } from 'react';
import api from '../api';
import { errMsg } from '../constants';

// GET helper. Pass { poll: 10000 } to refresh every 10 seconds (keeps admin/consultant views live).
export default function useFetch(url, { poll } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await api.get(url);
      setData(res.data);
      setError('');
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    setLoading(true);
    load();
    if (!poll) return;
    const t = setInterval(load, poll);
    return () => clearInterval(t);
  }, [load, poll]);

  return { data, loading, error, reload: load };
}
