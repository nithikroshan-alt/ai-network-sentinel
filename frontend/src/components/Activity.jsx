import { useState, useEffect } from "react";

// 🔥 Generate random IP
function generateIP() {
  return Array(4)
    .fill(0)
    .map(() => Math.floor(Math.random() * 255))
    .join(".");
}

// 🎯 Random type
function getType() {
  const rand = Math.random();
  if (rand > 0.85) return "Alert";
  if (rand > 0.6) return "Suspicious";
  return "Normal";
}

export default function Activity() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        ip: generateIP(),
        type: getType(),
        time: new Date(),
      };

      setLogs(prev => [newLog, ...prev.slice(0, 5)]); // keep last 6
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card span-4 activity-card">
      <h3>Recent Activity</h3>

      <div className="activity-list">
        {logs.map(log => (
          <div key={log.id} className="activity-item">

            {/* TYPE BADGE */}
            <span className={`badge ${log.type.toLowerCase()}`}>
              {log.type}
            </span>

            {/* IP */}
            <span className="ip">{log.ip}</span>

            {/* TIME */}
            <span className="time">
              {Math.floor((Date.now() - log.time) / 1000)} sec ago
            </span>

          </div>
        ))}
      </div>
    </div>
  );
}