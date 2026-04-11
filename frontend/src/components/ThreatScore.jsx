export default function ThreatScore() {
  const score = 72;

  const getColor = () => {
    if (score > 70) return "#ef4444";
    if (score > 40) return "#facc15";
    return "#00ffc3";
  };

  return (
    <div>

      <div className="score-bar">
        <div
          className="score-fill"
          style={{
            width: `${score}%`,
            background: getColor()
          }}
        />
      </div>

      <p style={{ marginTop: "10px" }}>
        {score}/100 Risk Level
      </p>

    </div>
  );
}