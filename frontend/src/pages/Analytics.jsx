import { useState, useEffect } from 'react';
import { useTelemetry, API_BASE } from '../hooks/useTelemetry';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, BarChart, Bar, CartesianGrid } from 'recharts';
import { FiTrendingUp, FiPieChart, FiBarChart2 } from 'react-icons/fi';
import axios from 'axios';

const PROTOCOLS = [
  { name: 'TCP',  value: 65, color: '#00ffc3' },
  { name: 'UDP',  value: 25, color: '#0ea5e9' },
  { name: 'ICMP', value: 10, color: '#facc15' },
];

export default function Analytics() {
  const { stats } = useTelemetry();
  const [trend, setTrend] = useState([]);

  useEffect(() => {
    setTrend(prev => [
      ...prev.slice(-20),
      { time: new Date().toLocaleTimeString().slice(0, 8), value: stats.total },
    ]);
  }, [stats.total]);

  return (
    <div className="dashboard-content" style={{ padding: 30 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', margin: 0 }}>Deep Analytics</h1>
        <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>Comprehensive traffic analysis and protocol breakdown</p>
      </div>

      {/* Stat summary row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18, marginBottom: 24 }}>
        {[
          { label: 'Total Intercepted', val: stats.total,       color: '#00ffc3' },
          { label: 'Threat Vectors',    val: stats.suspicious,  color: '#facc15' },
          { label: 'Critical Alerts',   val: stats.alerts,      color: '#ef4444' },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '20px 24px' }}>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</div>
            <div style={{ fontSize: 42, fontWeight: 900, color: s.color, marginTop: 8, lineHeight: 1 }}>{s.val}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Traffic Trend */}
        <div className="span-8">
          <div className="card" style={{ height: 320 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <FiTrendingUp color="#00ffc3" size={16} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1 }}>Traffic Density Trend</h3>
            </div>
            <ResponsiveContainer width="99%" height={240}>
              <AreaChart data={trend} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#00ffc3" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00ffc3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} minTickGap={40} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(0,255,195,0.2)', borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="value" stroke="#00ffc3" strokeWidth={2.5} fill="url(#trendGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Protocol Pie */}
        <div className="span-4">
          <div className="card" style={{ height: 320 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <FiPieChart color="#00ffc3" size={16} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1 }}>Protocol Split</h3>
            </div>
            <ResponsiveContainer width="99%" height={170}>
              <PieChart>
                <Pie data={PROTOCOLS} dataKey="value" innerRadius={55} outerRadius={75} strokeWidth={0}>
                  {PROTOCOLS.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
              {PROTOCOLS.map(p => (
                <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, boxShadow: `0 0 6px ${p.color}` }} />
                  <span style={{ color: '#94a3b8', flex: 1 }}>{p.name}</span>
                  <span style={{ color: 'white', fontWeight: 800 }}>{p.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Load bars & AI Insights */}
      <div className="dashboard-grid">
        <div className="span-8">
          <div className="card" style={{ height: 240 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <FiBarChart2 color="#00ffc3" size={16} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1 }}>System Load Analysis</h3>
            </div>
            <ResponsiveContainer width="99%" height={170}>
              <BarChart data={trend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
                <Bar dataKey="value" fill="rgba(0,255,195,0.15)" radius={[4, 4, 0, 0]} stroke="#00ffc3" strokeWidth={0.5} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} minTickGap={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="span-4">
          <div className="card" style={{ height: 240, background: 'linear-gradient(135deg, rgba(15,23,42,0.6) 0%, rgba(2,6,23,0.8) 100%)', border: '1px solid rgba(0,255,195,0.15)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div className="status-ping" style={{ width: 6, height: 6 }} />
              <h3 style={{ margin: 0, fontSize: 12, fontWeight: 900, color: '#00ffc3', textTransform: 'uppercase', letterSpacing: 1 }}>AI Surveillance Insights</h3>
            </div>
            <div style={{ fontSize: 12, color: '#94a3b8', lineHeight: '1.6' }}>
              <p style={{ margin: 0 }}>Detected <span style={{ color: 'white', fontWeight: 800 }}>{stats.suspicious > 5 ? 'High' : 'Low'}</span> frequency of port scanning from <span style={{ color: '#0ea5e9', fontWeight: 800 }}>Asia-Pacific</span> region.</p>
              <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 10, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: 9, fontWeight: 900, color: '#00ffc3', textTransform: 'uppercase', marginBottom: 4 }}>Neural Recommendation</div>
                <div style={{ color: 'white', fontSize: 11, fontWeight: 600 }}>Enable adaptive firewall filtering on ports 443 & 8080 immediately.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}