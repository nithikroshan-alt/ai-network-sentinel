import { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function AttackTrend() {
  const [data, setData] = useState(
    Array.from({ length: 10 }, (_, i) => ({
      time: i,
      value: Math.random() * 300 + 100
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [
        ...prev.slice(1),
        {
          time: prev[prev.length - 1].time + 1,
          value: Math.random() * 300 + 100
        }
      ]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data}>
        <XAxis dataKey="time" stroke="#aaa" />
        <Tooltip />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#00ffc3"
          fill="#00ffc3"
          fillOpacity={0.2}
          strokeWidth={3}
          isAnimationActive={true}
          animationDuration={1000}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}