import { useTelemetry } from '../hooks/useTelemetry';
import { FiSearch, FiDownload } from 'react-icons/fi';
import { useState } from 'react';

export default function Logs() {
  const { livePackets } = useTelemetry();
  const [search, setSearch] = useState('');

  const rows = livePackets.filter(p =>
    !search || p.src_ip.includes(search) || (p.dst_ip || '').includes(search) || (p.country || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-content" style={{ padding: 30 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', margin: 0 }}>Session Logs</h1>
          <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>Complete historical archive of all intercepted network events</p>
        </div>
        <button
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '9px 18px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)', color: '#94a3b8', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
          onClick={() => {
            const csv = ['Time,Source,Target,Protocol,Status,Country', ...livePackets.map(p => `${p.timestamp},${p.src_ip},${p.dst_ip},${p.protocol},${p.type},${p.country}`)].join('\n');
            const a = document.createElement('a'); a.href = 'data:text/csv,' + encodeURIComponent(csv); a.download = 'ntd_logs.csv'; a.click();
          }}
        >
          <FiDownload size={14} /> Export CSV
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <FiSearch size={14} color="#64748b" />
          <input
            type="text" placeholder="Search by IP, country…" value={search} onChange={e => setSearch(e.target.value)}
            style={{ background: 'transparent', border: 'none', outline: 'none', color: 'white', fontSize: 13, flex: 1 }}
          />
          <span style={{ fontSize: 11, color: '#475569', fontFamily: 'JetBrains Mono,monospace' }}>{rows.length} records</span>
        </div>

        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '130px 150px 150px 90px 110px 1fr', gap: 10, padding: '11px 24px', fontSize: 10, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: 1, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <span>Time</span><span>Source</span><span>Target</span><span>Proto</span><span>Status</span><span>Country</span>
        </div>

        <div style={{ maxHeight: 580, overflowY: 'auto' }}>
          {rows.map((p, i) => {
            const type  = p.type || 'normal';
            const color = type === 'alert' ? '#ef4444' : type === 'suspicious' ? '#facc15' : '#00ffc3';
            const ts    = p.timestamp ? p.timestamp.split(' ')[1]?.slice(0, 8) : '--:--:--';
            return (
              <div key={p.id ?? i} style={{
                display: 'grid', gridTemplateColumns: '130px 150px 150px 90px 110px 1fr', gap: 10,
                padding: '11px 24px', borderBottom: '1px solid rgba(255,255,255,0.03)', alignItems: 'center',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 11, color: '#64748b' }}>{ts}</span>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 12, fontWeight: 700, color: 'white' }}>{p.src_ip}</span>
                <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: 12, color: '#94a3b8' }}>{p.dst_ip}</span>
                <span style={{ fontSize: 12, color: '#0ea5e9', fontWeight: 700 }}>{p.protocol || 'TCP'}</span>
                <span className={`badge ${type}`}>{type.toUpperCase()}</span>
                <span style={{ fontSize: 12, color: '#64748b' }}>{p.country || '—'}</span>
              </div>
            );
          })}
          {rows.length === 0 && (
            <div style={{ padding: '60px', textAlign: 'center', color: '#475569', fontSize: 13 }}>No records found.</div>
          )}
        </div>
      </div>
    </div>
  );
}