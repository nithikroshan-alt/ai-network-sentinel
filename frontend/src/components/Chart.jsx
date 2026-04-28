import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ 
      background: 'rgba(15, 23, 42, 0.95)', 
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(0, 255, 195, 0.15)', 
      borderRadius: '16px', 
      padding: '12px 16px', 
      fontSize: '12px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.6)'
    }}>
      <div style={{ color: '#94a3b8', marginBottom: '10px', fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        T-STAMP: {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {payload.map(p => (
          <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: p.color, boxShadow: `0 0 10px ${p.color}` }} />
              <span style={{ color: '#cbd5e1', fontWeight: '600', fontSize: '11px' }}>{p.name}</span>
            </div>
            <span style={{ color: 'white', fontWeight: '900', fontFamily: 'JetBrains Mono, monospace' }}>{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Chart({ data = [] }) {
  const safe = data.length ? data : [{ time: '--:--', normal: 0, suspicious: 0, alerts: 0 }];

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={safe} margin={{ top: 20, right: 20, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id="gNorm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"  stopColor="var(--s-normal)" stopOpacity={0.25} />
              <stop offset="100%" stopColor="var(--s-normal)" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.02)" />

          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 10, fontWeight: '700' }} 
            minTickGap={45} 
          />

          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#475569', fontSize: 10, fontWeight: '600' }} 
          />

          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ stroke: 'rgba(0, 255, 195, 0.15)', strokeWidth: 1, strokeDasharray: '4 4' }}
          />

          {/* Normal Traffic Area - Stays on top of others visually */}
          <Area
            type="monotone"
            dataKey="normal"
            name="Normal"
            stroke="var(--s-normal)"
            strokeWidth={3}
            fill="url(#gNorm)"
            isAnimationActive={true}
            animationDuration={800}
          />

          {/* Suspicious - Separated visually by scale at the bottom */}
          <Area
            type="monotone"
            dataKey="suspicious"
            name="Suspicious"
            stroke="var(--s-suspicious)"
            strokeWidth={2}
            fill="rgba(250, 204, 21, 0.05)"
            isAnimationActive={true}
            animationDuration={1000}
          />

          {/* Alerts - Separated visually by scale at the bottom */}
          <Area
            type="monotone"
            dataKey="alerts"
            name="Alerts"
            stroke="var(--s-alert)"
            strokeWidth={2}
            fill="rgba(239, 68, 68, 0.05)"
            isAnimationActive={true}
            animationDuration={1200}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}