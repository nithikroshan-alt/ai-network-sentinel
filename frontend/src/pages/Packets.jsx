import { useState } from "react";

export default function Packets() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const data = [
    { ip: "192.168.1.1", protocol: "TCP", status: "normal", time: "2s ago" },
    { ip: "45.12.23.11", protocol: "UDP", status: "suspicious", time: "5s ago" },
    { ip: "103.21.45.2", protocol: "TCP", status: "alert", time: "8s ago" },
    { ip: "172.16.0.5", protocol: "UDP", status: "normal", time: "12s ago" },
  ];

  const filtered = data
    .filter((d) => filter === "all" || d.status === filter)
    .filter((d) => d.ip.includes(search));

  return (
    <div className="dashboard">
      <div className="card premium">

        <h3>Network Packets</h3>

        {/* 🔍 SEARCH + FILTER */}
        <div className="packet-topbar">
          <input
            type="text"
            placeholder="Search IP..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="packet-filters">
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("normal")}>Normal</button>
            <button onClick={() => setFilter("suspicious")}>Suspicious</button>
            <button onClick={() => setFilter("alert")}>Alerts</button>
          </div>
        </div>

        {/* 📊 TABLE */}
        <div className="packet-table">

          <div className="packet-header">
            <span>IP Address</span>
            <span>Protocol</span>
            <span>Status</span>
            <span>Time</span>
          </div>

          {filtered.map((pkt, i) => (
            <div key={i} className="packet-row">
              <span className="ip">{pkt.ip}</span>
              <span>{pkt.protocol}</span>
              <span className={`badge ${pkt.status}`}>
                {pkt.status.toUpperCase()}
              </span>
              <span className="time">{pkt.time}</span>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}