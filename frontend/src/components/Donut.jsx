import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";
import { useEffect, useState } from "react";

export default function Donut({ total, suspicious, alerts }) {
  const normal = total - suspicious;

  const [displayTotal, setDisplayTotal] = useState(0);

  // 🔢 COUNT-UP ANIMATION
  useEffect(() => {
    let start = 0;
    const duration = 500;
    const step = total / (duration / 16);

    const counter = setInterval(() => {
      start += step;
      if (start >= total) {
        start = total;
        clearInterval(counter);
      }
      setDisplayTotal(Math.floor(start));
    }, 16);

    return () => clearInterval(counter);
  }, [total]);

  const data = [
    { name: "Normal", value: normal, fill: "url(#normalGradient)" },
    { name: "Suspicious", value: suspicious, fill: "url(#warnGradient)" },
    { name: "Alerts", value: alerts, fill: "url(#alertGradient)" },
  ];

  return (
    <div className="donut-wrapper">

      {/* 🏷 TITLE */}
      <h3 className="donut-title">Threat Distribution</h3>

      <div className="donut-premium">
        <ResponsiveContainer width="100%" height={260}>
          <RadialBarChart
            innerRadius="60%"
            outerRadius="100%"
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            {/* 🌈 GRADIENTS */}
            <defs>
              <linearGradient id="normalGradient">
                <stop offset="0%" stopColor="#00f5c4" />
                <stop offset="100%" stopColor="#00c3ff" />
              </linearGradient>

              <linearGradient id="warnGradient">
                <stop offset="0%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>

              <linearGradient id="alertGradient">
                <stop offset="0%" stopColor="#ff4d4d" />
                <stop offset="100%" stopColor="#ff0000" />
              </linearGradient>
            </defs>

            <RadialBar
              dataKey="value"
              cornerRadius={12}
              background={false}
              clockWise
            />
          </RadialBarChart>
        </ResponsiveContainer>

        {/* 🔥 CENTER */}
        <div className="donut-center">
          <h1>{displayTotal}</h1>
          <p>Total Packets</p>
        </div>
      </div>
    </div>
  );
}