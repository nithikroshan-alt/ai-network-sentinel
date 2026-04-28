import { useTelemetry } from '../hooks/useTelemetry';
import { FiZap, FiActivity } from 'react-icons/fi';

export default function Live() {
  const { livePackets } = useTelemetry();

  return (
    <div className="dashboard-content" style={{ padding: 30 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', margin: 0 }}>Live Monitor</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
            <div className="status-ping" />
            <span style={{ fontSize: 10, fontWeight: 800, color: '#00ffc3', textTransform: 'uppercase', letterSpacing: 1.5 }}>Real-Time Packet Interception Active</span>
          </div>
        </div>
        <div style={{ background: 'rgba(0,255,195,0.06)', border: '1px solid rgba(0,255,195,0.2)', borderRadius: 12, padding: '8px 18px', fontSize: 12, fontWeight: 800, color: '#00ffc3', fontFamily: 'JetBrains Mono, monospace' }}>
          BUF {livePackets.length}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Table Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '130px 160px 160px 100px 1fr 120px', gap: 10, padding: '14px 28px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: 11, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1 }}>
          <span>Time</span><span>Source</span><span>Target</span><span>Proto</span><span>Status</span><span>Country</span>
        </div>

        {/* Rows */}
        <div style={{ maxHeight: 640, overflowY: 'auto' }}>
          {livePackets.length === 0 && (
            <div style={{ padding: '80px 28px', textAlign: 'center', color: '#475569', fontSize: 13 }}>
              Waiting for packets... Make sure the simulation is running.
            </div>
          )}
          {livePackets.map((p, i) => {
            const type  = p.type || 'normal';
            const color = type === 'alert' ? '#ef4444' : type === 'suspicious' ? '#facc15' : '#00ffc3';
            const ts    = p.timestamp ? p.timestamp.split(' ')[1]?.slice(0, 8) : '--:--:--';
            return (
              <div key={p.id ?? i} className="premium-table-row" style={{
                display: 'grid', gridTemplateColumns: '130px 160px 160px 100px 1fr 120px', gap: 10,
                padding: '13px 28px', borderBottom: '1px solid rgba(255,255,255,0.03)',
                alignItems: 'center', animation: 'feedRow 0.3s ease backwards',
                animationDelay: `${Math.min(i, 5) * 0.04}s`,
              }}>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: '#64748b' }}>{ts}</span>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 12, fontWeight: 700, color: 'white' }}>{p.src_ip}</span>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 12, color: '#94a3b8' }}>{p.dst_ip}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#0ea5e9' }}>{p.protocol || 'TCP'}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}` }} />
                  <span className={`badge ${type}`}>{type.toUpperCase()}</span>
                </div>
                <span style={{ fontSize: 11, color: '#64748b' }}>{p.country || '—'}</span>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        @keyframes feedRow { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
}