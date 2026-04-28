import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

/**
 * Central telemetry hook used by every page.
 * - polls /api/stats every 1.5s
 * - polls /api/packets every 1.5s
 * - trickles new packets into livePackets at 400ms intervals so the feed looks smooth
 */
export function useTelemetry() {
  const [stats, setStats]               = useState({ total: 0, suspicious: 0, alerts: 0 });
  const [livePackets, setLivePackets]   = useState([]);
  const [threats, setThreats]           = useState([]);
  const bufferRef   = useRef([]);
  const seenIds     = useRef(new Set());

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sRes, pRes, aRes] = await Promise.all([
          axios.get(`${API}/stats`),
          axios.get(`${API}/packets`),
          axios.get(`${API}/alerts`),
        ]);

        if (sRes.data) setStats(sRes.data);
        if (Array.isArray(aRes.data)) {
          const normalizedAlerts = aRes.data.map(a => ({
            id: a.alert_id,
            timestamp: a.time,
            src_ip: a.suspicious_ip,
            dst_ip: 'INTERNAL_NODE',
            type: 'alert',
            country: a.reason.split('from ')[1] || 'Unknown'
          }));
          setThreats(normalizedAlerts); 
        }

        if (Array.isArray(pRes.data)) {
          const freshIds = pRes.data.filter(p => !seenIds.current.has(p.id));
          if (freshIds.length > 0) {
            freshIds.forEach(p => seenIds.current.add(p.id));
            
            const normalised = freshIds.map(p => ({
              ...p,
              type: (p.status || 'normal').toLowerCase().includes('suspicious') ? 'suspicious' : 'normal',
            }));

            bufferRef.current = [...normalised, ...bufferRef.current].slice(0, 200);
          }
        }
      } catch (_) {}
    };

    fetchData();
    const pollTimer = setInterval(fetchData, 1500);

    const trickleTimer = setInterval(() => {
      if (bufferRef.current.length > 0) {
        const next = bufferRef.current.pop();
        setLivePackets(prev => [next, ...prev].slice(0, 50));
      }
    }, 400);

    return () => { clearInterval(pollTimer); clearInterval(trickleTimer); };
  }, []);

  return { stats, livePackets, threats };
}

export const API_BASE = API;
