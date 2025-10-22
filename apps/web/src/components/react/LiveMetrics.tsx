import React, { useEffect, useState } from 'react';

export default function LiveMetrics({ apiUrl }: { apiUrl: string }) {
  const [metrics, setMetrics] = useState({ visitors: 0, active: 0 });
  useEffect(() => {
    let mounted = true;
    const fetchMetrics = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/metrics`);
        if (!res.ok) return;
        const data = await res.json();
        if (mounted) setMetrics(data);
      } catch (e) {
        // ignore
      }
    };
    fetchMetrics();
    const id = setInterval(fetchMetrics, 5000);
    return () => { mounted = false; clearInterval(id); };
  }, [apiUrl]);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 bg-white rounded shadow">
        <div className="text-sm text-gray-500">Live Visitors</div>
        <div className="text-2xl font-bold">{metrics.visitors}</div>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <div className="text-sm text-gray-500">Active Editors</div>
        <div className="text-2xl font-bold">{metrics.active}</div>
      </div>
    </div>
  );
}
