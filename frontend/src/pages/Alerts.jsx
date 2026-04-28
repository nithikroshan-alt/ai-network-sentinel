import { useTelemetry, API_BASE } from '../hooks/useTelemetry';
import { FiAlertTriangle, FiTarget, FiZap } from 'react-icons/fi';
import axios from 'axios';

export default function Alerts() {
  const { threats } = useTelemetry();

  return (
    <div className="dashboard-content" style={{ padding: '30px 40px' }}>
      {/* 📡 HEADER SECTION */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: threats.length > 0 ? 'var(--s-alert)' : 'var(--s-normal)', boxShadow: `0 0 10px ${threats.length > 0 ? 'var(--s-alert)' : 'var(--s-normal)'}` }} />
            <h1 style={{ fontSize: 32, fontWeight: 900, color: 'var(--text-main)', margin: 0, letterSpacing: '-0.5px' }}>Terminal Intelligence</h1>
          </div>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)', fontWeight: 500 }}>Real-time spatial monitoring of active network penetrations</p>
        </div>
        
        <div style={{ display: 'flex', gap: 15, alignItems: 'center' }}>
          <button 
            className="btn-operational simulate" 
            onClick={() => axios.post(`${API_BASE}/start`)}
            style={{ padding: '12px 24px', borderRadius: 14, fontSize: 12 }}
          >
            <FiZap size={15} /> SECURE SIMULATION
          </button>
          
          {threats.length > 0 && (
            <div style={{ 
              padding: '8px 20px', borderRadius: 14, 
              background: 'rgba(239, 68, 68, 0.1)', 
              border: '1px solid rgba(239, 68, 68, 0.2)', 
              color: 'var(--red)', fontSize: 11, fontWeight: 900, 
              textTransform: 'uppercase', letterSpacing: 1.5,
              boxShadow: '0 0 20px rgba(239, 68, 68, 0.05)'
            }}>
              {threats.length} BREACH{threats.length > 1 ? 'ES' : ''} DETECTED
            </div>
          )}
        </div>
      </div>

      {/* ⚠️ THREAT GRID */}
      {threats.length === 0 ? (
        <div className="card" style={{ 
          textAlign: 'center', padding: '120px 40px', 
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          background: 'rgba(255,255,255,0.01)', borderStyle: 'dashed'
        }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--cyan-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
             <FiTarget size={32} color="var(--cyan)" />
          </div>
          <h2 style={{ color: 'var(--text-main)', fontSize: 24, fontWeight: 900, marginBottom: 12 }}>Perimeter Secure</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 15, maxWidth: 400, lineHeight: 1.6 }}> No anomalous signatures detected in the current surveillance cycle. Continuing background scan logic...</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {threats.map((t, i) => {
            const isAlert = t.type === 'alert';
            const color   = isAlert ? 'var(--s-alert)' : 'var(--s-suspicious)';
            const tsRaw = t.timestamp || '';
            const ts = tsRaw.includes('T') ? tsRaw.split('T')[1]?.slice(0, 8) : 
                       tsRaw.includes(' ') ? tsRaw.split(' ')[1]?.slice(0, 8) : 
                       tsRaw.slice(0, 8);
            
            return (
              <div key={t.id || i} className="threat-card card" style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '24px 34px',
                borderLeft: `5px solid ${color}`,
                background: isAlert ? 'rgba(239, 68, 68, 0.02)' : 'rgba(250, 204, 21, 0.02)',
                animation: 'threatSlideIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both',
                animationDelay: `${i * 0.05}s`,
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* AMBIENT BG GLOW */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: `radial-gradient(circle at 0% 50%, ${color}08, transparent 30%)`, pointerEvents: 'none' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: 28, zIndex: 2 }}>
                  <div className={isAlert ? 'ping-container alert' : 'ping-container suspicious'}>
                    <FiAlertTriangle color={color} size={24} />
                    <div className="inner-ping" style={{ borderColor: color }} />
                  </div>
                  
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <h4 style={{ margin: 0, fontSize: 18, fontWeight: 900, color: 'var(--text-main)', letterSpacing: '-0.2px' }}>
                        {isAlert ? 'HEURISTIC THREAT DETECTED' : 'NEURAL ANOMALY DETECTED'}
                      </h4>
                      <div style={{ fontSize: 9, fontWeight: 900, background: color, color: '#001', padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase' }}>{t.type}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--text-muted)', fontSize: 13, fontWeight: 500 }}>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-main)', background: 'var(--card)', padding: '2px 8px', borderRadius: 6, fontSize: 12, border: '1px solid var(--card-border)' }}>{t.src_ip}</span>
                      <span style={{ opacity: 0.5 }}>→</span>
                      <span style={{ fontWeight: 800, color: 'var(--text-main)' }}>INTERNAL_NODE</span>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--text-muted)', opacity: 0.3 }} />
                      <span>{t.country || 'External Origin'}</span>
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right', zIndex: 2 }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: 'var(--text-muted)', fontWeight: 800 }}>{ts}</div>
                  <div style={{ fontSize: 10, fontWeight: 900, color, textTransform: 'uppercase', letterSpacing: 1.5, marginTop: 10 }}>
                    {isAlert ? 'COUNTERMEASURES ENGAGED' : 'UNDER SURVEILLANCE'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @keyframes threatSlideIn {
          from { opacity: 0; transform: translateX(-20px); filter: blur(5px); }
          to { opacity: 1; transform: translateX(0); filter: blur(0); }
        }

        .ping-container {
          position: relative;
          padding: 16px;
          border-radius: 18px;
          background: var(--card);
          border: 1px solid var(--card-border);
          transition: all 0.3s;
        }

        .inner-ping {
          position: absolute;
          inset: -4px;
          border: 2px solid;
          border-radius: 20px;
          opacity: 0;
          animation: iconPing 2s infinite;
        }

        @keyframes iconPing {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        .threat-card:hover {
          transform: scale(1.01) translateY(-2px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          border-color: rgba(255,255,255,0.1);
        }
      `}</style>
    </div>
  );
}