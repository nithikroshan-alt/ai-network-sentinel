export default function Header({ onGenerate, onPause, onClear }) {
  return (
    <div className="header">

      <h1>AI Network Threat Dashboard</h1>
      <p className="subtitle">Live threat monitoring & analysis</p>

      <div className="controls">
        <button className="btn primary" onClick={onGenerate}>
          Generate Traffic
        </button>

        <button className="btn warn" onClick={onPause}>
          Pause
        </button>

        <button className="btn danger" onClick={onClear}>
          Clear Logs
        </button>
      </div>

    </div>
  );
}