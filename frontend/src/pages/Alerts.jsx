import { useState } from "react";

export default function Alerts() {
  const [search, setSearch] = useState("");

  const data = [
    { ip: "45.12.23.11", level: "suspicious", time: "5s ago" },
    { ip: "103.21.45.2", level: "alert", time: "8s ago" },
    { ip: "89.45.22.1", level: "alert", time: "12s ago" },
    { ip: "77.88.99.2", level: "suspicious", time: "15s ago" },
  ];

  const filtered = data.filter((d) => d.ip.includes(search));

  return (
    <div className="dashboard">
      <div className="card premium alerts-card">

        <h3>🚨 Active Threats</h3>

        {/* 🔍 SEARCH */}
        <div className="alerts-topbar">
          <input
            type="text"
            placeholder="Search IP..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 📊 TABLE */}
        <div className="alerts-table">

          <div className="alerts-header">
            <span>IP Address</span>
            <span>Threat Level</span>
            <span>Time</span>
          </div>

          {filtered.map((a, i) => (
            <div
              key={i}
              className={`alerts-row ${a.level === "alert" ? "high" : "mid"}`}
            >
              <span className="ip">{a.ip}</span>

              <span className={`badge ${a.level}`}>
                {a.level.toUpperCase()}
              </span>

              <span className="time">{a.time}</span>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}