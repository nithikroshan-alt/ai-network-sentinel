import { useState } from 'react';
import { useTelemetry } from '../hooks/useTelemetry';
import { FiSearch } from 'react-icons/fi';

const FILTERS = ['all', 'normal', 'suspicious', 'alert'];

const HexInspector = ({ packet, onClose }) => (
  <div style={{
    position: 'fixed', inset: 0, background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(12px)',
    zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
  }}>
    <div className="card" style={{ width: '100%', maxWidth: 700, padding: 32, border: '1px solid rgba(0,255,195,0.3)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: 'white', margin: 0 }}>Packet Payload Inspector</h2>
          <p style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>DPI Mapped Segment: <span style={{ color: '#00ffc3' }}>{packet.src_ip}</span></p>
        </div>
        <button onClick={onClose} className="btn-operational">Close</button>
      </div>

      <div style={{ 
        background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, 
        padding: 20, fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#475569',
        display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 10, lineHeight: 1.8
      }}>
        {Array.from({ length: 64 }).map((_, i) => (
          <span key={i} style={{ color: i % 3 === 0 ? '#00ffc3' : i % 5 === 0 ? '#ef4444' : '#94a3b8' }}>
            {Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0')}
          </span>
        ))}
      </div>

      <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
         <button className="btn-premium primary" style={{ flex: 1, fontSize: 11 }}>Copy Hex Data</button>
         <button className="btn-operational simulate" style={{ flex: 1, fontSize: 11 }}>Isolate Source Node</button>
      </div>
    </div>
  </div>
);

export default function Packets() {
  const { livePackets }     = useTelemetry();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const rows = livePackets
    .filter(p => filter === 'all' || p.type === filter)
    .filter(p => !search || p.src_ip.includes(search) || (p.dst_ip || '').includes(search));

  return (
    <div className="dashboard-content" style={{ padding: 30 }}>
      {selected && <HexInspector packet={selected} onClose={() => setSelected(null)} />}
      
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', margin: 0 }}>Packet Inspector</h1>
        <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>Real-time deep packet inspection and classification</p>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '8px 14px' }}>
            <FiSearch size={14} color="#64748b" />
            <input
              type="text"
              placeholder="Filter by IP address…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ background: 'transparent', border: 'none', outline: 'none', color: 'white', fontSize: 13, width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '7px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.07)',
                background: filter === f ? '#00ffc3' : 'rgba(255,255,255,0.03)',
                color: filter === f ? '#001' : '#94a3b8',
                fontSize: 11, fontWeight: 800, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: 0.5,
                transition: 'all 0.2s',
              }}>{f}</button>
            ))}
          </div>
        </div>

        {/* Header Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '160px 160px 100px 1fr 130px', gap: 12, padding: '12px 24px', fontSize: 10, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <span>Source IP</span><span>Target IP</span><span>Protocol</span><span>Status</span><span>Country</span>
        </div>

        <div style={{ maxHeight: 600, overflowY: 'auto' }}>
          {rows.map((p, i) => {
            const type  = p.type || 'normal';
            const color = type === 'alert' ? '#ef4444' : type === 'suspicious' ? '#facc15' : '#00ffc3';
            return (
              <div key={p.id ?? i} 
                className="premium-table-row" 
                onClick={() => setSelected(p)}
                style={{
                  display: 'grid', gridTemplateColumns: '160px 160px 100px 1fr 130px', gap: 12,
                  padding: '12px 24px', borderBottom: '1px solid rgba(255,255,255,0.03)', alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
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
          {rows.length === 0 && (
            <div style={{ padding: '60px', textAlign: 'center', color: '#475569', fontSize: 13 }}>
              No packets match your filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}