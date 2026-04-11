import ThreatPie from "../components/ThreatPie";
import ProtocolBar from "../components/ProtocolBar";
import AttackTrend from "../components/AttackTrend";
import TopPorts from "../components/TopPorts";
import ThreatScore from "../components/ThreatScore";

export default function Analytics() {
  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="header">
        <h1>📊 Analytics</h1>
        <p className="subtitle">Traffic insights & threat intelligence</p>
      </div>

      {/* GRID */}
      <div className="dashboard-grid">

        {/* PIE */}
        <div className="span-6">
          <div className="card">
            <h3>Threat Distribution</h3>
            <ThreatPie />
          </div>
        </div>

        {/* BAR */}
        <div className="span-6">
          <div className="card">
            <h3>Protocol Usage</h3>
            <ProtocolBar />
          </div>
        </div>

        {/* TREND */}
        <div className="span-12">
          <div className="card">
            <h3>Attack Trends</h3>
            <AttackTrend />
          </div>
        </div>

        {/* PORTS */}
        <div className="span-6">
          <div className="card">
            <h3>Top Targeted Ports</h3>
            <TopPorts />
          </div>
        </div>

        {/* SCORE */}
        <div className="span-6">
          <div className="card">
            <h3>Threat Score</h3>
            <ThreatScore />
          </div>
        </div>

      </div>
    </div>
  );
}