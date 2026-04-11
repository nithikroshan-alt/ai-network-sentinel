import { useEffect, useState } from "react";
import world from "../data/world.json";

export default function Map() {
  const [connections, setConnections] = useState([]);

  // 🌍 HOTSPOTS
  const hotspots = [
    { lat: 37.77, lng: -122.41 }, // USA
    { lat: 28.61, lng: 77.2 },    // India
    { lat: 51.5, lng: -0.12 },    // UK
    { lat: 35.68, lng: 139.69 },  // Japan
    { lat: 48.85, lng: 2.35 },    // France
    { lat: -33.86, lng: 151.2 },  // Australia
  ];

  // 🔥 GENERATE CONNECTION
  const generateConnection = () => {
    const from = hotspots[Math.floor(Math.random() * hotspots.length)];
    const to = hotspots[Math.floor(Math.random() * hotspots.length)];

    return {
      from,
      to,
      type: ["normal", "suspicious", "alert"][
        Math.floor(Math.random() * 3)
      ],
      id: Math.random(),
    };
  };

  // ⚡ LIVE ATTACK FLOW
  useEffect(() => {
    const interval = setInterval(() => {
      setConnections((prev) => [
        generateConnection(),
        ...prev.slice(0, 8),
      ]);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // 📍 PROJECTION
  const project = ([lng, lat]) => {
    const x = ((lng + 180) / 360) * 800;
    const y = ((90 - lat) / 180) * 350;
    return [x, y];
  };

  // 🌍 COUNTRY PATH
  const getPath = (coords) => {
    return coords
      .map((ring) =>
        ring
          .map(([lng, lat], i) => {
            const [x, y] = project([lng, lat]);
            return `${i === 0 ? "M" : "L"}${x},${y}`;
          })
          .join(" ") + " Z"
      )
      .join(" ");
  };

  // 🔥 CURVED LINE
  const createCurve = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;

    const curve = 0.3;

    const cx = x1 + dx / 2;
    const cy = y1 + dy / 2 - Math.abs(dx) * curve;

    return `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
  };

  return (
    <div className="card span-8">
      <h3>Global Threat Map</h3>

      <svg viewBox="0 0 800 350" className="map-svg">

        {/* 🌍 COUNTRIES */}
        {world.features?.map((f, i) => {
          const { type, coordinates } = f.geometry;

          let d = "";

          try {
            if (type === "Polygon") {
              d = getPath(coordinates);
            } else if (type === "MultiPolygon") {
              d = coordinates.map((poly) => getPath(poly)).join(" ");
            }
          } catch {
            return null;
          }

          return <path key={i} d={d} className="country" />;
        })}

        {/* 🔥 CONNECTIONS */}
        {connections.map((c) => {
          const [x1, y1] = project([c.from.lng, c.from.lat]);
          const [x2, y2] = project([c.to.lng, c.to.lat]);

          return (
            <g key={c.id}>

              {/* CURVED PATH */}
              <path
                id={`path-${c.id}`}
                d={createCurve(x1, y1, x2, y2)}
                className={`attack-path ${c.type}`}
              />

              {/* MOVING DOT */}
              <circle r="3" className={`moving-dot ${c.type}`}>
                <animateMotion dur="2s" repeatCount="indefinite">
                  <mpath href={`#path-${c.id}`} />
                </animateMotion>
              </circle>

              {/* SOURCE */}
              <circle cx={x1} cy={y1} r="4" className={`pulse ${c.type}`} />

              {/* DEST */}
              <circle cx={x2} cy={y2} r="5" className={`pulse ${c.type}`} />

            </g>
          );
        })}

      </svg>
    </div>
  );
}