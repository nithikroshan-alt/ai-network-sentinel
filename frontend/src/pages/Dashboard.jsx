import axios from 'axios';
import { FiShield, FiZap, FiActivity, FiTarget, FiPause, FiPlay, FiDatabase, FiGlobe } from 'react-icons/fi';
import Stats    from '../components/Stats';
import Chart    from '../components/Chart';
import Activity from '../components/Activity';
import Map      from '../components/Map';
import ThreatPie from '../components/ThreatPie';
import TerminalLog from '../components/TerminalLog';
import { useTelemetry, API_BASE } from '../hooks/useTelemetry';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const { stats, livePackets } = useTelemetry();
  const [running, setRunning]  = useState(true);
  const [chart, setChart]      = useState([]);

  // Build chart data whenever stats update
  useEffect(() => {
    setChart(prev => [
      ...prev.slice(-30),
      {
        time:       new Date().toLocaleTimeString().slice(0, 8),
        normal:     Math.max(0, stats.total - stats.suspicious - stats.alerts),
        suspicious: stats.suspicious,
        alerts:     stats.alerts,
      },
    ]);
  }, [stats.total, stats.suspicious, stats.alerts]);

  const simulate = () => axios.post(`${API_BASE}/start`).then(() => setRunning(true)).catch(() => {});
  const pause    = () => axios.post(`${API_BASE}/pause`).then(() => setRunning(p => !p)).catch(() => {});
  const clear    = () => axios.post(`${API_BASE}/clear`).then(() => window.location.reload()).catch(() => {});

  return (
    <div className="dashboard-content" style={{ padding: 30, position: 'relative', overflowX: 'hidden' }}>

      {/* 🚀 PREMIUM GLOW ACCENT (BACKGROUND) */}
      <div style={{
         position: 'absolute',
         top: '-100px',
         right: '-100px',
         width: '400px',
         height: '400px',
         background: 'radial-gradient(circle, rgba(0, 255, 195, 0.03) 0%, transparent 70%)',
         pointerEvents: 'none',
         zIndex: 0
      }} />

      {/* ═══ HEADER BANNER ═══ */}
      <div className="card header-banner" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 24, 
        padding: '24px 36px',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden'
      }}>
        {/* Animated Background Glint for Header */}
        <div style={{
           position: 'absolute',
           top: 0, left: '-100%',
           width: '100%', height: '100%',
           background: 'linear-gradient(90deg, transparent, rgba(0, 255, 195, 0.05), transparent)',
           animation: 'holographicSweep 4s linear infinite',
           pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ 
            width: 52, height: 52, 
            borderRadius: 16, 
            background: 'rgba(0,255,195,0.1)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            boxShadow: '0 0 25px rgba(0,255,195,0.15)',
            border: '1px solid rgba(0,255,195,0.2)'
          }}>
            <FiShield size={26} color="var(--cyan)" />
          </div>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: 'var(--text-main)', margin: 0, letterSpacing: -0.5 }}>Welcome back, {localStorage.getItem('ntd_username') || 'nithik'}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginTop: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div className="status-ping" />
                <span style={{ fontSize: 10, fontWeight: 800, color: 'var(--cyan)', textTransform: 'uppercase', letterSpacing: 2 }}>System Surveillance Active</span>
              </div>
              <div style={{ width: 1, height: 10, background: 'var(--card-border)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 9, fontWeight: 900, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Neural Core</div>
                <div style={{ display: 'flex', gap: 3 }}>
                   {[1,2,3,4].map(i => <div key={i} style={{ width: 4, height: 8, background: i < 4 ? 'var(--cyan)' : 'var(--text-muted)', borderRadius: 1, opacity: i < 4 ? 1 : 0.2, animation: i === 3 ? 'pulse 1s infinite alternate' : 'none' }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-operational simulate" onClick={simulate}><FiZap size={13} /> Simulate Attack</button>
          <button className="btn-operational" onClick={pause}>{running ? <FiPause size={13}/> : <FiPlay size={13}/>} {running ? 'Pause Feed' : 'Resume Feed'}</button>
          <button className="btn-operational" onClick={clear}><FiDatabase size={13} /> Clear Logs</button>
        </div>
      </div>

      {/* ═══ STATS ROW ═══ */}
      <div className="stats-grid">
        <Stats title="Total Packets"  value={stats.total}                    icon={FiZap}      trend="+6.2%" isUp />
        <Stats title="Normal Traffic" value={stats.total - stats.suspicious} icon={FiShield}   trend="+4.8%" isUp />
        <Stats title="Suspicious"     value={stats.suspicious}               icon={FiActivity} trend="-2.4%" isUp={false} />
        <Stats title="Alerts"         value={stats.alerts}                   icon={FiTarget}   trend="+0.3%" isUp />
      </div>

      {/* ═══ CHART + PIE ═══ */}
      <div className="dashboard-grid">
        <div className="span-8">
          <div className="card" style={{ height: 340 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)' }} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Network Traffic Analysis</h3>
            </div>
            <Chart data={chart} />
          </div>
        </div>

        <div className="span-4">
          <div className="card" style={{ height: 340, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)' }} />
                <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Threat Distribution</h3>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
              <ThreatPie total={stats.total} suspicious={stats.suspicious} alerts={stats.alerts} />
            </div>
            
            {/* 📟 MINI SYSTEM LOG (Tactical Detail) */}
            <div style={{ 
               marginTop: 15, 
               paddingTop: 15, 
               borderTop: '1px solid var(--card-border)',
               height: 100
            }}>
               <TerminalLog />
            </div>
          </div>
        </div>
      </div>

      {/* ═══ MAP + FEED ═══ */}
      <div className="dashboard-grid">
        <div className="span-8">
          <div className="card" style={{ height: 420 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)' }} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Global Threat Map</h3>
            </div>
            <Map packets={livePackets} />
          </div>
        </div>

        <div className="span-4">
          <div className="card" style={{ height: 420, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', boxShadow: '0 0 8px var(--cyan)' }} />
              <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Live Traffic Feed</h3>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', paddingRight: 4 }}>
              <Activity packets={livePackets} />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}