import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "TCP", value: 400 },
  { name: "UDP", value: 250 },
  { name: "ICMP", value: 150 }
];

export default function ProtocolBar() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#aaa" />
        <Tooltip />
        <Bar
          dataKey="value"
          fill="#00ffc3"
          radius={[10, 10, 0, 0]}
          animationDuration={1200}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}