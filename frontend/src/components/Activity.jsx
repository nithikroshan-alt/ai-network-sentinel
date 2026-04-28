/* Activity / Live Traffic Feed — 'Liquid-Flow' Edition */
export default function Activity({ packets = [] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingBottom: '20px' }}>
      {packets.length === 0 && (
        <p style={{ color: '#475569', fontSize: 13, textAlign: 'center', padding: '40px 0', animation: 'fadeIn 1s ease' }}>
          Initializing Surveillance Nodes...
        </p>
      )}
      
      {packets.slice(0, 30).map((pkt, i) => {
        const type  = pkt.type || 'normal';
        const color = type === 'alert' ? '#ef4444' : type === 'suspicious' ? '#facc15' : '#00ffc3';
        const ts    = pkt.timestamp ? pkt.timestamp.split(' ')[1]?.slice(0, 8) : '--:--:--';
        
        // We use the ID as key to ensure stability during prepends
        return (
          <div 
            key={pkt.id || i} 
            className="premium-table-row activity-row-anim" 
            style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              padding: '12px 18px', borderRadius: '14px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.04)',
              cursor: 'default',
              overflow: 'hidden',
              flexShrink: 0
            }}
          >
            {/* Status Indicator with internal glow */}
            <div style={{ 
              width: '8px', height: '8px', 
              borderRadius: '50%', 
              background: color, 
              boxShadow: `0 0 10px ${color}, inset 0 0 4px rgba(0,0,0,0.5)`,
              flexShrink: 0 
            }} />

            {/* Ingress Data Cluster */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', fontWeight: '800', color: 'var(--text-main)' }}>
                  {pkt.src_ip}
                </span>
                <span style={{ fontSize: '8px', color: 'var(--cyan)', border: '1px solid var(--cyan)', padding: '1px 5px', borderRadius: '4px', fontWeight: '900', opacity: 0.6 }}>AI VERIFIED</span>
              </div>
              <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {pkt.country || 'External Node'} · {pkt.protocol || 'TCP'}
              </span>
            </div>

            {/* Classification Badge */}
            <div style={{ textAlign: 'right' }}>
              <div className={`badge ${type}`} style={{ fontSize: '9px', padding: '2px 8px' }}>
                {type.toUpperCase()}
              </div>
              <div style={{ fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', marginTop: '4px' }}>
                {ts}
              </div>
            </div>
          </div>
        );
      })}

      <style>{`
        .activity-row-anim {
          animation: liquidReveal 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @keyframes liquidReveal {
          0% { 
            opacity: 0; 
            max-height: 0; 
            margin-top: -10px; 
            transform: scale(0.95) translateY(-10px);
            filter: blur(8px);
          }
          100% { 
            opacity: 1; 
            max-height: 80px; 
            margin-top: 0; 
            transform: scale(1) translateY(0);
            filter: blur(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}