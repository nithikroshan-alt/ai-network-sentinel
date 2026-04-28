import { FiUser, FiMail, FiShield, FiCpu, FiClock } from "react-icons/fi";

export default function Profile() {
  const username = "nithik";
  
  return (
    <div className="dashboard-content" style={{ padding: '35px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: '900', color: 'white', marginBottom: '40px' }}>User Security Profile</h1>

      <div className="dashboard-grid">
        <div className="span-4">
          <div className="card" style={{ textAlign: 'center', padding: '50px 30px', position: 'relative' }}>
             {/* Holographic ID Scan Mask */}
             <div style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                background: 'linear-gradient(rgba(0,255,195,0.02) 2px, transparent 2px)',
                backgroundSize: '100% 4px',
                opacity: 0.3, pointerEvents: 'none'
             }} />

             <div style={{ 
                width: '130px', height: '130px', borderRadius: '50%', 
                background: 'linear-gradient(135deg, #00ffc3, #0ea5e9)', 
                margin: '0 auto 25px auto', display: 'flex', alignItems: 'center', 
                justifyContent: 'center', fontSize: '52px', color: '#020617', fontWeight: '900',
                boxShadow: '0 0 40px rgba(0, 255, 195, 0.4)',
                position: 'relative', overflow: 'hidden',
                border: '4px solid rgba(255,255,255,0.1)'
             }}>
                {/* VERTICAL SCAN LINE */}
                <div style={{
                   position: 'absolute',
                   top: 0, left: 0, width: '100%', height: '3px',
                   background: '#fff',
                   boxShadow: '0 0 15px #00ffc3, 0 0 30px #00ffc3',
                   animation: 'scanDown 3s ease-in-out infinite'
                }} />
                {username[0].toUpperCase()}
             </div>
             <h2 style={{ fontSize: '24px', margin: 0, color: 'white' }}>{username}</h2>
             <p style={{ color: '#00ffc3', fontWeight: 'bold', fontSize: '12px', marginTop: '5px' }}>EXECUTIVE ANALYST • L1 ACCESS</p>
             
             <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', textAlign: 'left' }}>
                   <FiMail color="#64748b" />
                   <span style={{ fontSize: '13px', color: '#e2e8f0' }}>{username}@ntd-surveillance.com</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', textAlign: 'left' }}>
                   <FiShield color="#64748b" />
                   <span style={{ fontSize: '13px', color: '#e2e8f0' }}>Biometric Auth Enabled</span>
                </div>
             </div>
          </div>
        </div>

        <div className="span-8">
           <div className="card" style={{ height: '100%' }}>
              <h3 style={{ fontSize: '18px', color: 'white', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                 <FiCpu color="#00ffc3" /> System Access Metrics
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                 <div style={{ padding: '25px', background: 'rgba(0,255,195,0.02)', border: '1px solid rgba(0,255,195,0.1)', borderRadius: '16px' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 'bold' }}>SESSIONS TODAY</div>
                    <div style={{ fontSize: '32px', fontWeight: '900', color: 'white', marginTop: '10px' }}>14</div>
                 </div>
                 <div style={{ padding: '25px', background: 'rgba(239,68,68,0.02)', border: '1px solid rgba(239,68,68,0.1)', borderRadius: '16px' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 'bold' }}>THREATS NEUTRALIZED</div>
                    <div style={{ fontSize: '32px', fontWeight: '900', color: 'white', marginTop: '10px' }}>102</div>
                 </div>
              </div>

              <div style={{ marginTop: '30px', padding: '25px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8', fontSize: '13px' }}>
                    <FiClock /> LAST LOGIN: <span style={{ color: 'white' }}>2 minutes ago from 192.168.1.45</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
