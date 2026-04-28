import { useTelemetry, API_BASE } from '../hooks/useTelemetry';
import { FiMap, FiZap, FiAlertCircle, FiShield } from 'react-icons/fi';
import Map from '../components/Map';
import Stats from '../components/Stats';
import Activity from '../components/Activity';

export default function MapPage() {
  const { stats, livePackets } = useTelemetry();

  return (
    <div className="dashboard-content" style={{ padding: 30 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', margin: 0 }}>Global Threat Map</h1>
        <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>Real-time spatial intelligence of network intrusions</p>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <Stats title="Total Hits"    value={stats.total}      icon={FiZap}          trend="+3%" isUp />
        <Stats title="Threat Actors" value={stats.suspicious} icon={FiAlertCircle}  trend="+8%" isUp />
        <Stats title="Clean Nodes"   value={stats.total - stats.alerts} icon={FiShield} trend="+5%" isUp />
      </div>

      <div className="dashboard-grid">
        <div className="span-12">
          <div className="card" style={{ minHeight: 600 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ffc3', boxShadow: '0 0 10px #00ffc3' }} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 2 }}>High-Fidelity Spatial Surveillance</h3>
            </div>
            <div style={{ height: 500 }}>
               <Map packets={livePackets} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}