const ports = [
  { port: 443, count: 320 },
  { port: 80, count: 210 },
  { port: 22, count: 180 },
  { port: 21, count: 90 }
];

export default function TopPorts() {
  return (
    <div>
      {ports.map((p, i) => (
        <div key={i} style={{ marginBottom: "15px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Port {p.port}</span>
            <span>{p.count}</span>
          </div>

          <div className="bar-bg">
            <div
              className="bar-fill"
              style={{
                width: `${p.count / 4}px`
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}