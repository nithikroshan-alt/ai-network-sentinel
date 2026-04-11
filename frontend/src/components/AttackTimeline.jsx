import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function AttackTimeline() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [
        ...prev.slice(-10),
        {
          time: new Date().toLocaleTimeString().slice(3, 8),
          value: Math.floor(Math.random() * 500)
        }
      ]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3 style={{ color: "#00ffc3", marginBottom: "8px" }}>
        
      </h3>

      <div style={{ width: "100%", height: "200px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="time" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#00ffc3"
              fill="#00ffc3"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}