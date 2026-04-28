import { useState, useEffect } from 'react';

const LegendItem = ({ label, value, color, delay }) => (
  <div className="legend-item" style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '12px 18px', borderRadius: '14px', background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.05)', marginBottom: '8px', width: '180px',
    animation: 'legendIn 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both',
    animationDelay: `${delay}s`
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div className="legend-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: color, boxShadow: `0 0 10px ${color}` }} />
      <span style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</span>
    </div>
    <span style={{ fontSize: '13px', fontWeight: '800', color: color, fontFamily: 'JetBrains Mono, monospace' }}>{value}</span>
  </div>
);

export default function ThreatPie({ total = 0, suspicious = 0, alerts = 0 }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const nVal = total > 0 ? Math.round(((total - suspicious - alerts) / total) * 100) : 0;
  const sVal = total > 0 ? Math.round((suspicious / total) * 100) : 0;
  const aVal = total > 0 ? Math.round((alerts / total) * 100) : 0;

  const size = 180;
  const center = size / 2;
  const strokeWidth = 8;
  const r1 = 70; // Normal
  const r2 = 55; // Suspicious
  const r3 = 40; // Alerts

  const getDash = (r, val) => {
    const circ = 2 * Math.PI * r;
    // If value is > 0, ensure at least 2% is visible so it's not a ghost ring
    const displayVal = val > 0 ? Math.max(val, 3) : 0;
    return mounted ? `${(displayVal / 100) * circ} ${circ}` : `0 ${circ}`;
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '40px', justifyContent: 'center', width: '100%', padding: '10px 0' }}>
      
      {/* 🎡 MULTI-ORBITAL SVG */}
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}>
          
          {/* 🌌 ATMOSPHERIC AURA */}
          <circle cx={center} cy={center} r={r1 + 10} fill="none" stroke="var(--s-normal)" strokeWidth="1" opacity="0.05" className="aura-breath" />
          
          {/* TRACK 1: NORMAL (OUTER) */}
          <circle cx={center} cy={center} r={r1} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth={strokeWidth} />
          <circle 
            cx={center} cy={center} r={r1} fill="none" 
            stroke="var(--s-normal)" strokeWidth={strokeWidth}
            strokeDasharray={getDash(r1, nVal)}
            strokeLinecap="round"
            className="orbit-ring-pulse ring-fast"
            style={{ filter: 'drop-shadow(0 0 8px var(--s-normal))' }}
          />

          {/* TRACK 2: SUSPICIOUS (MIDDLE) */}
          <circle cx={center} cy={center} r={r2} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth={strokeWidth} />
          <circle 
            cx={center} cy={center} r={r2} fill="none" 
            stroke="var(--s-suspicious)" strokeWidth={strokeWidth}
            strokeDasharray={getDash(r2, sVal)}
            strokeLinecap="round"
            className="orbit-ring-pulse ring-mid"
            style={{ filter: 'drop-shadow(0 0 8px var(--s-suspicious))' }}
          />

          {/* TRACK 3: ALERTS (INNER) */}
          <circle cx={center} cy={center} r={r3} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth={strokeWidth} />
          <circle 
            cx={center} cy={center} r={r3} fill="none" 
            stroke="var(--s-alert)" strokeWidth={strokeWidth}
            strokeDasharray={getDash(r3, aVal)}
            strokeLinecap="round"
            className="orbit-ring-pulse ring-slow"
            style={{ filter: 'drop-shadow(0 0 8px var(--s-alert))' }}
          />
        </svg>

        {/* 📟 CENTRAL DATA HUD */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          textAlign: 'center', zIndex: 10
        }}>
          <div className="glitch-text" style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '-2px' }}>{total}</div>
          <div style={{ fontSize: '9px', fontWeight: '800', color: 'var(--text-muted)', letterSpacing: '2px', marginTop: '4px' }}>TOTAL</div>
        </div>
      </div>

      {/* 📊 LEGEND PANEL */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <LegendItem label="Normal"     value={total - suspicious - alerts} color="var(--s-normal)" delay={0.1} />
        <LegendItem label="Suspicious" value={suspicious} color="var(--s-suspicious)" delay={0.2} />
        <LegendItem label="Alerts"     value={alerts} color="var(--s-alert)" delay={0.3} />
      </div>

      <style>{`
        .orbit-ring-pulse {
          transition: stroke-dasharray 1.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* 🚀 DIFFERENTIAL ROTATION */
        .ring-fast { animation: rotateRing 20s linear infinite; transform-origin: center; }
        .ring-mid  { animation: rotateRing 35s linear reverse infinite; transform-origin: center; }
        .ring-slow { animation: rotateRing 50s linear infinite; transform-origin: center; }

        @keyframes rotateRing {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .aura-breath {
          animation: auraBreath 4s ease-in-out infinite;
          transform-origin: center;
        }
        @keyframes auraBreath {
          0%, 100% { transform: scale(1); opacity: 0.05; }
          50% { transform: scale(1.1); opacity: 0.15; }
        }

        @keyframes legendIn {
          from { opacity: 0; transform: translateX(20px) skewX(-10deg); }
          to   { opacity: 1; transform: translateX(0) skewX(0); }
        }

        .legend-item:hover {
          background: rgba(255,255,255,0.06);
          transform: scale(1.05) translateX(5px);
        }

        .glitch-text {
            animation: textGlow 2s ease-in-out infinite alternate;
        }
        @keyframes textGlow {
            from { text-shadow: 0 0 10px rgba(255,255,255,0.2); }
            to { text-shadow: 0 0 25px rgba(0,255,195,0.5); }
        }
      `}</style>
    </div>
  );
}