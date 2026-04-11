import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Chart({ data }) {
  return (
    <div className="card">
      <h3>Attack Trends</h3>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorNormal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00ffc3" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#00ffc3" stopOpacity={0}/>
            </linearGradient>

            <linearGradient id="colorSuspicious" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffcc00" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#ffcc00" stopOpacity={0}/>
            </linearGradient>

            <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff4d4f" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#ff4d4f" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#1f2a40" />

          <XAxis dataKey="time" stroke="#aaa" />
          <YAxis stroke="#aaa" />

          <Tooltip />

          {/* 🔥 SMOOTH CURVED WAVES */}
          <Area
            type="natural"
            dataKey="normal"
            stroke="#00ffc3"
            fill="url(#colorNormal)"
            isAnimationActive={true}
            animationDuration={800}
          />

          <Area
            type="natural"
            dataKey="suspicious"
            stroke="#ffcc00"
            fill="url(#colorSuspicious)"
            isAnimationActive={true}
            animationDuration={800}
          />

          <Area
            type="natural"
            dataKey="alerts"
            stroke="#ff4d4f"
            fill="url(#colorAlerts)"
            isAnimationActive={true}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}