import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiHome, FiList, FiAlertTriangle, FiMap,
  FiBarChart2, FiDatabase, FiActivity, FiSettings, FiLogOut
} from 'react-icons/fi';
import { LuShieldCheck } from 'react-icons/lu';

const NAV = [
  { to: '/',         icon: FiHome,        label: 'Dashboard'   },
  { to: '/packets',  icon: FiList,        label: 'Packets'     },
  { to: '/alerts',   icon: FiAlertTriangle, label: 'Alerts'   },
  { to: '/map',      icon: FiMap,         label: 'Threat Map'  },
  { to: '/analytics',icon: FiBarChart2,   label: 'Analytics'   },
  { to: '/logs',     icon: FiDatabase,    label: 'Logs'        },
  { to: '/live',     icon: FiActivity,    label: 'Live Monitor'},
  { to: '/settings', icon: FiSettings,    label: 'Settings'    },
];

export default function Sidebar() {
  const navigate  = useNavigate();
  const username  = localStorage.getItem('ntd_username') || 'nithik';
  const initial   = username[0]?.toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem('ntd_username');
    window.location.href = '/login';
  };

  return (
    <nav className="sidebar">

      {/* BRAND */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 8px', marginBottom: 32 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--cyan-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 16px var(--cyan-glow)' }}>
          <LuShieldCheck size={20} color="var(--cyan)" />
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--text-main)', letterSpacing: -0.5 }}>NTD COMMAND</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <div className="status-ping" style={{ width: 5, height: 5 }} />
            <span style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>Surveillance v2.4 Active</span>
          </div>
        </div>
      </div>

      {/* NAV LINKS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => isActive ? 'active' : ''}
            style={({ isActive }) => ({
               transition: 'all 0.3s ease',
               position: 'relative',
               overflow: 'hidden'
            })}
          >
            <div className="nav-icon-container" style={{ display: 'flex', alignItems: 'center', transition: 'all 0.3s ease' }}>
              <Icon size={18} />
            </div>
            <span style={{ transition: 'all 0.3s ease' }}>{label}</span>
          </NavLink>
        ))}
      </div>

      {/* PROFILE FOOTER */}
      <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: 20, marginTop: 20 }}>
        <div
          onClick={() => navigate('/profile')}
          style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--card-border)', cursor: 'pointer', marginBottom: 12, transition: 'background 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--card)'}
        >
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,var(--cyan),#0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 15, color: 'white', flexShrink: 0 }}>
            {initial}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)' }}>{username}</div>
            <div style={{ 
              fontSize: 9, 
              fontWeight: 800, 
              color: 'var(--cyan)', 
              textTransform: 'uppercase', 
              letterSpacing: '1px',
              border: '1px solid var(--cyan)',
              padding: '2px 8px',
              borderRadius: '99px',
              marginTop: '4px',
              background: 'var(--cyan-glow)'
            }}>
              Executive Analyst
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '8px 12px', borderRadius: 10, border: 'none', background: 'transparent', color: '#f87171', fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <FiLogOut size={14} /> Sign Out System
        </button>
      </div>

    </nav>
  );
}