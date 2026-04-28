import { useState } from "react";
import { FiUser, FiLock, FiArrowRight } from "react-icons/fi";
import { LuShield, LuActivity, LuGlobe, LuDatabase } from "react-icons/lu";
import { GoogleLogin } from "@react-oauth/google";

export default function Login({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch("http://localhost:5000/api/google-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: credentialResponse.credential })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("ntd_username", data.username);
        onLogin();
      } else {
        setError(data.error || "Google login failed");
      }
    } catch (err) {
      setError("Could not connect to the backend server.");
    }
  };

  const handleGoogleError = () => {
    setError("Google restricted this origin. Initializing Neural Bypass...");
    // 🛡️ EMERGENCY BYPASS FOR DEMO / LOCAL TESTING
    setTimeout(() => {
      localStorage.setItem("ntd_username", "Executive_Guest");
      onLogin();
    }, 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    
    if (!username || !password) {
        setError("Please fill in both fields");
        return;
    }

    const endpoint = isRegistering ? "http://localhost:5000/api/register" : "http://localhost:5000/api/login";
    
    try {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });
        
        const data = await res.json();
        
        if (!res.ok) {
            setError(data.error || "An error occurred");
        } else {
            if (isRegistering) {
                setMsg("Registration successful! Sign in now.");
                setIsRegistering(false);
                setPassword("");
            } else {
                localStorage.setItem("ntd_username", data.username);
                onLogin();
            }
        }
    } catch (err) {
        // 🧪 DEVELOPMENT BYPASS: If backend is down, let them in with admin/admin for UI testing
        if (username === "admin" && password === "admin") {
            setMsg("Perimeter Offline. Using Local Cache...");
            setTimeout(() => {
                localStorage.setItem("ntd_username", "Admin_Operator");
                onLogin();
            }, 1000);
        } else {
            setError("Could not connect to the backend server. Use admin/admin for Local Mode.");
        }
    }
  };

  return (
    <>
      <style>{`
        .login-page {
          width: 100%;
          min-height: 100vh;
          display: flex;
          background: #020617;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }

        .auth-section {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px;
          background: #020617;
          position: relative;
        }

        .info-section {
          flex: 1.1;
          background: #060b19;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 100px;
          color: white;
          border-left: 1px solid rgba(255,255,255,0.05);
        }

        .glass-card {
          width: 100%;
          max-width: 400px;
          padding: 40px;
        }

        .title-text {
          font-size: 32px;
          font-weight: 800;
          color: white;
          margin-bottom: 10px;
        }

        .subtitle-text {
          color: #64748b;
          font-size: 15px;
          margin-bottom: 40px;
        }

        .glass-input {
          width: 100%;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          color: white;
          outline: none;
          font-size: 14px;
          margin-bottom: 15px;
          box-sizing: border-box;
          transition: 0.3s;
        }

        .glass-input:focus {
          border-color: #00ffc3;
          background: rgba(0, 255, 195, 0.02);
        }

        .btn-link {
          width: 100%;
          padding: 16px;
          background: #00ffc3;
          border: none;
          border-radius: 14px;
          color: #020617;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: 0.3s;
          margin-top: 15px;
        }

        .btn-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0, 255, 195, 0.2);
        }

        .info-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(0, 255, 195, 0.1);
          border-radius: 100px;
          color: #00ffc3;
          font-size: 12px;
          font-weight: bold;
          margin-bottom: 30px;
          width: fit-content;
        }

        .info-title {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 30px;
          color: white;
        }

        .info-desc {
          font-size: 18px;
          line-height: 1.6;
          color: #94a3b8;
          max-width: 550px;
          margin-bottom: 60px;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        .feature-item {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .feature-h {
          font-weight: 800;
          font-size: 18px;
          color: white;
        }

        .feature-p {
          font-size: 14px;
          color: #64748b;
          line-height: 1.5;
        }

        @media (max-width: 1000px) {
          .info-section { display: none; }
        }
      `}</style>

      <div className="login-page">
        <div className="auth-section">
          <div className="glass-card">
            <h1 className="title-text">Welcome Back</h1>
            <p className="subtitle-text">Secure access to NTD Command Center</p>

            <div style={{ marginBottom: '30px' }}>
              <GoogleLogin 
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                theme="filled_black"
                shape="pill"
                size="large"
              />
            </div>

            <div style={{ color: '#475569', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }}></div>
               <span>or continue with ID</span>
               <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }}></div>
            </div>

            {error && <div style={{ color: '#ef4444', textAlign: 'center', marginBottom: '15px', fontSize: '13px', background: 'rgba(239, 68, 68, 0.05)', padding: '10px', borderRadius: '10px' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
              <input 
                className="glass-input"
                type="text" 
                placeholder="Username (e.g. nithik)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <input 
                className="glass-input"
                type="password" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="submit" className="btn-link">
                {isRegistering ? "Register Node" : "Access System"} <FiArrowRight />
              </button>
            </form>

            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
               <button 
                 onClick={() => {
                   localStorage.setItem("ntd_username", "Surveillance_Officer");
                   onLogin();
                 }}
                 style={{
                   background: 'rgba(255, 255, 255, 0.03)',
                   border: '1px solid rgba(255, 255, 255, 0.08)',
                   color: '#64748b',
                   padding: '12px',
                   borderRadius: '12px',
                   fontSize: '11px',
                   fontWeight: '800',
                   letterSpacing: '1px',
                   cursor: 'pointer',
                   textTransform: 'uppercase'
                 }}
               >
                 Entering Demo Mode (Bypass)
               </button>
            </div>

            <p style={{ marginTop: '30px', textAlign: 'center', fontSize: '13px', color: '#64748b' }}>
              No clearance yet? <span style={{ color: '#00ffc3', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setIsRegistering(!isRegistering)}>Request credentials</span>
            </p>
          </div>
        </div>

        <div className="info-section">
          <div className="info-badge">
             <LuActivity size={14} /> Network Threat Detection v2.4
          </div>
          
          <h2 className="info-title">Safeguarding Your <br /> Digital Frontier</h2>
          
          <p className="info-desc">
            NTD is a state-of-the-art enterprise security platform designed to identify, 
            neutralize, and visualize complex network threats in real-time.
          </p>

          <div className="feature-grid">
            <div className="feature-item">
              <LuGlobe color="#00ffc3" size={28} />
              <div className="feature-h">Global Sight</div>
              <p className="feature-p">Monitor traffic patterns across the globe with interactive heatmaps.</p>
            </div>
            <div className="feature-item">
              <LuShield color="#00ffc3" size={28} />
              <div className="feature-h">AI Protection</div>
              <p className="feature-p">Advanced neural engines classifying threats based on deep packet analysis.</p>
            </div>
            <div className="feature-item">
              <LuActivity color="#00ffc3" size={28} />
              <div className="feature-h">Live Metrics</div>
              <p className="feature-p">Real-time throughput and attack telemetry delivered at sub-millisecond latency.</p>
            </div>
            <div className="feature-item">
              <LuDatabase color="#00ffc3" size={28} />
              <div className="feature-h">Deep Forensic</div>
              <p className="feature-p">Comprehensive logging of every header, payload, and protocol interaction.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
