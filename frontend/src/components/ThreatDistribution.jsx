import { useEffect, useState } from "react";

export default function ThreatDistribution() {
  const [widths, setWidths] = useState({
    normal: 0,
    suspicious: 0,
    alert: 0,
  });

  useEffect(() => {
    setTimeout(() => {
      setWidths({
        normal: 70,
        suspicious: 20,
        alert: 10,
      });
    }, 300);
  }, []);

  return (
    <div className="distribution-container">

      <div className="bar-group">
        <div
          className="bar normal glow"
          style={{ width: `${widths.normal}%` }}
        ></div>
        <span>Normal (70%)</span>
      </div>

      <div className="bar-group">
        <div
          className="bar suspicious glow"
          style={{ width: `${widths.suspicious}%` }}
        ></div>
        <span>Suspicious (20%)</span>
      </div>

      <div className="bar-group">
        <div
          className="bar alert glow"
          style={{ width: `${widths.alert}%` }}
        ></div>
        <span>Alerts (10%)</span>
      </div>

    </div>
  );
}