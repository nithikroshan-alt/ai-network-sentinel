import { useState, useEffect } from "react";
import Header from "../components/Header";
import Stats from "../components/Stats";
import Chart from "../components/Chart";
import Activity from "../components/Activity";
import Map from "../components/Map";
import Donut from "../components/Donut";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    suspicious: 0,
    alerts: 0,
  });

  const [chartData, setChartData] = useState([]);
  const [prevStats, setPrevStats] = useState(null);
  const [running, setRunning] = useState(true);

  // 🔥 FETCH REAL DATA
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      fetch("http://localhost:5000/api/stats")
        .then(res => res.json())
        .then(data => {

          // 🔥 DELTA CALCULATION (WAVE EFFECT)
          if (prevStats) {
            const normalDelta =
              (data.total - data.suspicious) -
              (prevStats.total - prevStats.suspicious);

            const suspiciousDelta =
              data.suspicious - prevStats.suspicious;

            const alertsDelta =
              data.alerts - prevStats.alerts;

            setChartData(prev => [
              ...prev.slice(-25),
              {
                time: new Date().toLocaleTimeString().slice(3, 8),

                // 🌊 ADD SMALL VARIATION FOR SMOOTH WAVES
                normal: normalDelta + Math.random() * 2,
                suspicious: suspiciousDelta + Math.random(),
                alerts: alertsDelta + Math.random(),
              }
            ]);
          }

          setPrevStats(data);
          setStats(data);
        });
    }, 500); // ⚡ FAST REFRESH

    return () => clearInterval(interval);
  }, [running, prevStats]);

  // 🔥 BUTTONS

  const handleGenerate = () => {
    fetch("http://localhost:5000/api/start", { method: "POST" });
    setRunning(true);
  };

  const handlePause = () => {
    fetch("http://localhost:5000/api/pause", { method: "POST" });
    setRunning(false);
  };

  const handleClear = () => {
    fetch("http://localhost:5000/api/clear", { method: "POST" })
      .then(() => {
        setStats({ total: 0, suspicious: 0, alerts: 0 });
        setChartData([]);
        setPrevStats(null);
      });
  };

  return (
    <div className="dashboard">

      <Header
        onGenerate={handleGenerate}
        onPause={handlePause}
        onClear={handleClear}
      />

      <div className="stats-grid">
        <Stats title="Total Packets" value={stats.total} />
        <Stats title="Normal Traffic" value={stats.total - stats.suspicious} />
        <Stats title="Suspicious" value={stats.suspicious} />
        <Stats title="Alerts" value={stats.alerts} />
      </div>

      <div className="dashboard-grid">

        <div className="span-8">
          <Chart data={chartData} />
        </div>

        <div className="span-4">
          <Activity />
        </div>

        <div className="span-8">
          <Map />
        </div>

        <div className="span-4">
          <Donut
            total={stats.total}
            suspicious={stats.suspicious}
            alerts={stats.alerts}
          />
        </div>

      </div>
    </div>
  );
}