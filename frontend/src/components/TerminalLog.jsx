import { useState, useEffect } from 'react';

const LOG_MESSAGES = [
  "INITIALIZING SURVEILLANCE MESH...",
  "PINGING NODE: 192.168.1.1 [OK]",
  "ENCRYPTING TRAFFIC BYTES (AES-256)...",
  "NEURAL FILTER LOADED: LEVEL 4",
  "UPLINK STABILIZED: 480Gbps",
  "THREAT HEURISTICS: ACTIVE",
  "DATABASE CLEANUP: SCHEDULED",
  "GEO-LOCATOR SYNCED [NASA-MESH]",
  "ANOMALY DETECTED IN SECTOR 7",
  "AUTO-MITIGATION: STANDBY",
  "KERNEL ISOLATION: SECURE",
  "BLOCKING IP: 54.23.1.201 [FAILURE]",
];

export default function TerminalLog() {
  const [logs, setLogs] = useState(["SYSTEM BOOT SUCCESSFUL..."]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs(prev => [
        ...prev.slice(-14),
        `[${new Date().toLocaleTimeString()}] ${LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)]}`
      ]);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      color: '#00ffc3',
      lineHeight: '1.4',
      padding: '4px',
      height: '100%',
      overflow: 'hidden',
      textShadow: '0 0 5px rgba(0, 255, 195, 0.3)'
    }}>
      {logs.map((log, i) => (
        <div key={i} style={{ opacity: (i + 1) / logs.length }}>
          {log}
        </div>
      ))}
    </div>
  );
}
