import { useEffect, useState } from "react";

export default function Live() {
  const [packets, setPackets] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const statuses = ["Normal", "Suspicious", "Attack"];

      const newPacket = {
        ip: `192.168.0.${Math.floor(Math.random() * 255)}`,
        port: [80, 443, 22, 8080][Math.floor(Math.random() * 4)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        time: new Date().toLocaleTimeString()
      };

      setPackets((prev) => [newPacket, ...prev.slice(0, 12)]);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page">
      <h2>📡 Live Monitor</h2>

      <div className="card">
        {packets.map((p, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr 1fr",
              padding: "10px",
              borderBottom: "1px solid #1e293b",
              fontSize: "14px"
            }}
          >
            <span>{p.time}</span>
            <span>{p.ip}</span>
            <span>Port {p.port}</span>
            <span
              style={{
                color:
                  p.status === "Attack"
                    ? "#f87171"
                    : p.status === "Suspicious"
                    ? "#facc15"
                    : "#6ee7b7"
              }}
            >
              {p.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}