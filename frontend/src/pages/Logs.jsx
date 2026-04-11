import { useEffect, useState } from "react";

export default function Logs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const types = ["INFO", "WARNING", "CRITICAL"];
      const randomType = types[Math.floor(Math.random() * types.length)];

      const newLog = {
        time: new Date().toLocaleTimeString(),
        message: "Suspicious packet detected",
        type: randomType
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 20)]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      <h2>📜 System Logs</h2>

      <div className="card" style={{ maxHeight: 400, overflowY: "auto" }}>
        {logs.map((log, i) => (
          <div
            key={i}
            style={{
              padding: "10px",
              borderBottom: "1px solid #1e293b",
              color:
                log.type === "CRITICAL"
                  ? "#f87171"
                  : log.type === "WARNING"
                  ? "#facc15"
                  : "#6ee7b7"
            }}
          >
            [{log.time}] {log.type} — {log.message}
          </div>
        ))}
      </div>
    </div>
  );
}