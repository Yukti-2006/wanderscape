import { useState, useEffect } from 'react';
function useFetch(url) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [trigger, setTrigger] = useState(0);
  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    setLoading(true); setError(null); setData(null);
    fetch(url)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((d) => { if (!cancelled) setData(d); })
      .catch((e) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [url, trigger]);
  const refetch = () => setTrigger((t) => t + 1);
  return { data, loading, error, refetch };
}
export default useFetch;
