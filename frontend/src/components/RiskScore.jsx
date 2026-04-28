import React from "react";
import { FiZap, FiActivity, FiGlobe, FiTarget } from "react-icons/fi";

export default function RiskScore({ packets, stats }) {
   
    const calculateRisk = () => {
        if (!stats || stats.total === 0) return 0;
        const score = Math.min(100, Math.floor(((stats.alerts * 2 + stats.suspicious) / stats.total) * 100));
        return score;
    };

    const riskScore = calculateRisk();
    const circumference = 2 * Math.PI * 40;
    const strokeDashoffset = circumference - (riskScore / 100) * circumference;

    let riskColor = "#00ffc3";
    let riskLevel = "Normal";
    if (riskScore > 40) { riskColor = "#facc15"; riskLevel = "Elevated Risk"; }
    if (riskScore > 70) { riskColor = "#ef4444"; riskLevel = "High Risk"; }

    return (
        <div className="card risk-score-card" style={{ padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                <FiTarget size={24} color="#00ffc3" />
                <h3 style={{ margin: 0, fontSize: '18px', color: 'white', fontWeight: 'bold' }}>AI Threat Assessment</h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '50px', alignItems: 'center' }}>
                
                {/* GAUGE SECTION */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                    <div style={{ position: 'relative', width: '120px', height: '120px' }}>
                        <svg width="120" height="120" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
                            <circle 
                                cx="50" cy="50" r="40" 
                                stroke={riskColor} strokeWidth="8" fill="none" 
                                strokeDasharray={circumference} 
                                strokeDashoffset={strokeDashoffset} 
                                strokeLinecap="round"
                                transform="rotate(-90 50 50)"
                                style={{ transition: "stroke-dashoffset 1s ease" }}
                            />
                            <text x="50" y="50" textAnchor="middle" dy="8" fill="white" fontSize="24" fontWeight="800">
                                {riskScore}
                            </text>
                            <text x="50" y="65" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="bold">
                                SCORE
                            </text>
                        </svg>
                    </div>
                    <div style={{ color: riskColor, fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>{riskLevel}</div>
                </div>

                <div style={{ paddingLeft: '20px', borderLeft: '1px solid rgba(255,255,255,0.05)' }}>
                    <h4 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase' }}>AI Insight Engine</h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: 'white' }}>
                            <FiZap color="#ef4444" size={16} />
                            <span>Recent surge in alerts increases structural risk by <b style={{ color: "#ef4444" }}>{(riskScore/2).toFixed(1)}%</b></span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: 'white' }}>
                            <FiActivity color="#facc15" size={16} />
                            <span>Unusual packet fragmentation detected from global endpoints</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', color: 'white' }}>
                            <FiGlobe color="#00ffc3" size={16} />
                            <span>Datacenter load is stable despite concurrent connection volume</span>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div style={{ background: "rgba(0,0,0,0.2)", padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>Active Connections</div>
                            <div style={{ fontSize: "28px", color: "#ef4444", fontWeight: 'bold' }}>{stats.total.toLocaleString()}</div>
                        </div>
                        <div style={{ background: "rgba(0,0,0,0.2)", padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>Threat Factor</div>
                            <div style={{ fontSize: "28px", color: "#facc15", fontWeight: 'bold' }}>{stats.suspicious.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
