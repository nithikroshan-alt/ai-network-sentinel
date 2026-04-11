export default function SidePanel() {
  return (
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
          <span className="ip">192.168.1.1</span>
          <span className="badge alert">Alert</span>
        </div>

        <div className="activity-item">
          <span className="ip">10.0.0.5</span>
          <span className="badge suspicious">Suspicious</span>
        </div>

        <div className="activity-item">
          <span className="ip">172.16.0.3</span>
          <span className="badge normal">Normal</span>
        </div>
      </div>

    </div>
  );
}