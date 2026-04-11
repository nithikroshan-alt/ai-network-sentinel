import Map from "../components/Map";
import Stats from "../components/Stats";
import AttackTimeline from "../components/AttackTimeline";
import ThreatDistribution from "../components/ThreatDistribution";

export default function MapPage() {
  return (
    <div className="dashboard">

      <div className="header">
        <h1>🌐 Threat Map</h1>
        <p className="subtitle">Live global attack monitoring</p>
      </div>

      <div className="stats-grid">
        <Stats title="Total Attacks" value="1250" />
        <Stats title="Active Threats" value="50" />
        <Stats title="Critical Alerts" value="19" />
      </div>

      <div className="dashboard-grid">

        <div className="span-8">
          <Map />
        </div>

        <div className="span-4">
          <div className="card">
            <h3>🌍 Top Attacked Countries</h3>

            <div className="activity-list">
              <div className="activity-item">
                <span>🇺🇸 USA</span>
                <span className="badge alert">120</span>
              </div>

              <div className="activity-item">
                <span>🇮🇳 India</span>
                <span className="badge suspicious">95</span>
              </div>

              <div className="activity-item">
                <span>🇩🇪 Germany</span>
                <span className="badge normal">60</span>
              </div>
            </div>

            <h3 style={{ marginTop: "20px" }}>Recent Attacks</h3>

            <div className="activity-list">
              <div className="activity-item">
                <span>192.168.1.1</span>
                <span className="badge alert">Alert</span>
              </div>

              <div className="activity-item">
                <span>10.0.0.5</span>
                <span className="badge suspicious">Suspicious</span>
              </div>

              <div className="activity-item">
                <span>172.16.0.3</span>
                <span className="badge normal">Normal</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 🔥 FIXED SECTION */}
      <div className="dashboard-grid equal-height" style={{ marginTop: "20px" }}>

        <div className="span-6">
          <div className="card full-height">
            <h3>📈 Attack Timeline</h3>
            <AttackTimeline />
          </div>
        </div>

        <div className="span-6">
          <div className="card full-height center-content">
            <h3>⚠️ Threat Distribution</h3>
            <ThreatDistribution />
          </div>
        </div>

      </div>

    </div>
  );
}