import { useEffect, useState } from "react";

export default function ThreatDistribution() {
  const [progressData, setProgressData] = useState([0, 0, 0]);

  const data = [
    { name: "Normal", value: 60, color: "#6EE7B7" },
    { name: "Suspicious", value: 25, color: "#FDE047" },
    { name: "Alerts", value: 15, color: "#F87171" }
  ];

  const size = 220;
  const center = size / 2;

  // 🔥 Smooth animation
  useEffect(() => {
    let frame = 0;
    const duration = 800; // ms
    const fps = 60;
    const totalFrames = (duration / 1000) * fps;

    const interval = setInterval(() => {
      frame++;

      const progress = frame / totalFrames;

      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic

      setProgressData(
        data.map((d) => d.value * eased)
      );

      if (frame >= totalFrames) clearInterval(interval);
    }, 1000 / fps);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: "25px",
        width: "100%",
        height: 240,
        padding: "0 10px"
      }}
    >
      {/* CHART */}
      <div style={{ position: "relative", width: size, height: size }}>
        
        {/* CENTER TEXT */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center"
          }}
        >
          <h1 style={{ margin: 0, fontSize: 30, color: "#6EE7B7" }}>
            100%
          </h1>
          <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>
            Total Traffic
          </p>
        </div>

        <svg width={size} height={size}>
          {data.map((item, i) => {
            const baseRadius = 85;
            const stroke = 8;
            const gap = 2;

            const radius = baseRadius - i * (stroke + gap);
            const circumference = 2 * Math.PI * radius;

            const animatedValue = progressData[i] || 0;
            const progress = (animatedValue / 100) * circumference;

            return (
              <g key={i}>
                {/* TRACK */}
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth={stroke}
                />

                {/* ANIMATED ARC */}
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={stroke}
                  strokeDasharray={`${progress} ${circumference}`}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${center} ${center})`}
                  style={{
                    transition: "stroke-dasharray 0.1s linear"
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* LEGEND */}
      <div style={{ fontSize: 14 }}>
        {data.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 10
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                background: item.color,
                borderRadius: "50%",
                marginRight: 8
              }}
            />
            {item.name} — {item.value}%
          </div>
        ))}
      </div>
    </div>
  );
}