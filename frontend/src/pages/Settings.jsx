import { useState } from 'react';
import { FiShield, FiBell, FiEye, FiSettings, FiTrash2, FiSave, FiLock, FiCpu } from 'react-icons/fi';

const SettingCard = ({ title, icon: Icon, children }) => (
  <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
      <div style={{ padding: 10, borderRadius: 12, background: 'rgba(0, 255, 195, 0.1)', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
        <Icon size={18} color="#00ffc3" />
      </div>
      <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: 'white', textTransform: 'uppercase', letterSpacing: 1 }}>{title}</h3>
    </div>
    <div style={{ flex: 1 }}>{children}</div>
  </div>
);

const Toggle = ({ label, enabled, onToggle }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
    <span style={{ fontSize: 13, color: '#94a3b8', fontWeight: '600' }}>{label}</span>
    <div 
      onClick={onToggle}
      style={{
        width: 44, height: 22, borderRadius: 11,
        background: enabled ? '#00ffc3' : 'rgba(255, 255, 255, 0.1)',
        position: 'relative', cursor: 'pointer', transition: 'all 0.3s ease',
        boxShadow: enabled ? '0 0 15px rgba(0, 255, 195, 0.3)' : 'none'
      }}
    >
      <div style={{
        width: 16, height: 16, borderRadius: '50%', background: 'white',
        position: 'absolute', top: 3, left: enabled ? 25 : 3,
        transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
      }} />
    </div>
  </div>
);

export default function Settings() {
  const [motion, setMotion] = useState(true);
  const [alerts, setAlerts] = useState(true);
  const [proxy, setProxy]   = useState(false);

  return (
    <div className="dashboard-content" style={{ padding: 30 }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', margin: 0 }}>System Configuration</h1>
        <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>Control the NTD Command perimeter and visual algorithms</p>
      </div>

      <div className="dashboard-grid">
        
        {/* NETWORK & AI SETTINGS */}
        <div className="span-6">
          <SettingCard title="Network Thresholds" icon={FiCpu}>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 11, color: '#475569', fontWeight: 900, textTransform: 'uppercase', marginBottom: 8 }}>AI Threat Sensitivity</label>
              <input type="range" style={{ width: '100%', accentColor: '#00ffc3', cursor: 'pointer' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: '#64748b', fontFamily: 'JetBrains Mono' }}>
                <span>MIN</span><span>BALANCED</span><span>MAX</span>
              </div>
            </div>
            <Toggle label="Automated Threat Mitigation" enabled={proxy} onToggle={() => setProxy(!proxy)} />
            <Toggle label="Enable Heuristic Analysis" enabled={true} />
          </SettingCard>
        </div>

        {/* SECURITY & AUTH */}
        <div className="span-6">
          <SettingCard title="Security Protocol" icon={FiLock}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 11, color: '#475569', fontWeight: 900, textTransform: 'uppercase', marginBottom: 8 }}>Primary API Key</label>
              <div style={{ display: 'flex', gap: 10 }}>
                <input 
                  type="password" 
                  value="xxxxxxxxxxxxxxxxxxxx" 
                  readOnly
                  style={{ flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 14px', color: 'white', fontSize: 13 }} 
                />
                <button className="btn-operational">Revoke</button>
              </div>
            </div>
            <Toggle label="Two-Factor Neural Auth" enabled={true} />
            <Toggle label="Session Encryption (AES-256)" enabled={true} />
          </SettingCard>
        </div>

        {/* VISUAL PREFERENCES */}
        <div className="span-6">
          <SettingCard title="Interface Logic" icon={FiEye}>
            <Toggle label="Advanced Motion Blur" enabled={motion} onToggle={() => setMotion(!motion)} />
            <Toggle label="Holographic Glint Effects" enabled={true} />
            <Toggle label="Ambient Atmosphere Particles" enabled={true} />
            <Toggle label="Show Dashboard Tooltips" enabled={alerts} onToggle={() => setAlerts(!alerts)} />
          </SettingCard>
        </div>

        {/* THEME SELECTION */}
        <div className="span-6">
          <SettingCard title="Visual Profile" icon={FiEye}>
             <label style={{ display: 'block', fontSize: 11, color: '#475569', fontWeight: 900, textTransform: 'uppercase', marginBottom: 12 }}>Tactical Color Palette</label>
             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {[
                  { id: 'default', name: 'Cyan Mirage', color: '#00ffc3' },
                  { id: 'blood',   name: 'Blood Red',    color: '#ef4444' },
                  { id: 'purple',  name: 'Midnight',     color: '#a855f7' },
                  { id: 'amber',   name: 'Tactical',     color: '#facc15' },
                  { id: 'light',   name: 'Neural Light', color: '#0ea5e9' },
                ].map(t => (
                  <div 
                    key={t.id}
                    onClick={() => {
                      document.documentElement.setAttribute('data-theme', t.id);
                    }}
                    style={{
                      cursor: 'pointer', padding: '10px', borderRadius: '12px', textAlign: 'center',
                      background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = t.color}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                  >
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: t.color, margin: '0 auto 8px auto', boxShadow: `0 0 10px ${t.color}` }} />
                    <div style={{ fontSize: 9, fontWeight: 800, color: 'white', textTransform: 'uppercase' }}>{t.name}</div>
                  </div>
                ))}
             </div>
          </SettingCard>
        </div>

        {/* SYSTEM DESTRUCTIVE ACTIONS */}
        <div className="span-6">
          <SettingCard title="Core Maintenance" icon={FiTrash2}>
            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 20 }}>DANGEROUS: These actions will modify the persistent hardware state.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <button 
                className="btn-operational simulate" 
                style={{ height: 44, fontSize: 11 }}
                onClick={() => alert('Wiping Database Logs...')}
              >
                Purge All Logs
              </button>
              <button 
                className="btn-operational" 
                style={{ height: 44, fontSize: 11 }}
                onClick={() => window.location.reload()}
              >
                Reset UI state
              </button>
            </div>
          </SettingCard>
        </div>

      </div>

      {/* SAVE BUTTON FOOTER */}
      <div style={{ marginTop: 40, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 28, display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          className="btn-premium primary" 
          style={{ padding: '14px 40px', fontSize: 14, boxShadow: '0 10px 30px rgba(0, 255, 195, 0.2)' }}
        >
          <FiSave size={18} /> Deploy Configuration
        </button>
      </div>

    </div>
  );
}