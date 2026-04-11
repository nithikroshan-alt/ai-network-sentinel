import { useState } from "react";

export default function Settings() {
  const [threshold, setThreshold] = useState(70);

  return (
    <div className="page">
      <h2>⚙️ Settings</h2>

      <div className="card">
        <label>Threat Alert Threshold: {threshold}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          style={{ width: "100%" }}
        />
      </div>

      <div className="card">
        <button className="btn">Save Settings</button>
      </div>
    </div>
  );
}