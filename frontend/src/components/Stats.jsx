/* Stat card — matches photo: icon TL, trend TR, label BL, large number BR */
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';

export default function Stats({ title, value = 0, icon: Icon, trend, isUp }) {
  return (
    <div className="card stat-card" style={{ animation: 'fadeSlideUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) backwards' }}>
      <div className="stat-top">
        <div className="stat-icon" style={{ background: 'var(--cyan-glow)', transition: 'all 0.4s ease' }}>
          <Icon size={18} color="var(--cyan)" />
        </div>
        <span className={`stat-trend ${isUp ? 'up' : 'down'}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '800' }}>
          {isUp ? <FiArrowUp size={10}/> : <FiArrowDown size={10}/>} {trend}
        </span>
      </div>
      <div className="stat-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '14px' }}>
        <span className="stat-label" style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>{title}</span>
        <span className="stat-value" style={{ fontSize: '30px', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '-1.5px' }}>{value.toLocaleString()}</span>
      </div>
    </div>
  );
}