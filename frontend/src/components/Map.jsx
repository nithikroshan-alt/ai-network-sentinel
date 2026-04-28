import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const WORLD_GEOJSON_URL = "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";

// Hub Location: Central Defense Perimeter (Dashboard Location)
const HUB_COORDS = [20.59, 78.96]; // India (Center point for visual flow)

const COUNTRY_COORDS = {
  'United Kingdom': [55.37, -3.43],
  'United States': [37.09, -95.71],
  'China': [35.86, 104.19],
  'Russia': [61.52, 105.31],
  'Germany': [51.16, 10.45],
  'France': [46.22, 2.21],
  'Japan': [36.20, 138.25],
  'India': [20.59, 78.96],
  'Brazil': [-14.23, -51.92],
  'Australia': [-25.27, 133.77],
  'Canada': [56.13, -106.34],
};

export default function Map({ packets = [] }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const vectorsRef = useRef(null);
  const markersRef = useRef(null);

  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;

    const map = L.map(containerRef.current, {
      center: [20, 0],
      zoom: 1.6,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
      dragging: true,
    });

    let isMounted = true;
    fetch(WORLD_GEOJSON_URL)
      .then(res => res.json())
      .then(data => {
        if (isMounted && mapRef.current) {
          L.geoJSON(data, {
            style: {
              fillColor: 'var(--cyan)',
              weight: 0.8,
              color: 'var(--cyan)',
              opacity: 0.1,
              fillOpacity: 0.03,
            }
          }).addTo(mapRef.current);
        }
      });

    vectorsRef.current = L.layerGroup().addTo(map);
    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    
    setTimeout(() => { if (isMounted && map) map.invalidateSize(); }, 200);

    return () => {
      isMounted = false;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!vectorsRef.current || !mapRef.current) return;
    vectorsRef.current.clearLayers();
    markersRef.current.clearLayers();

    // Add The Defense Hub Marker
    const hubIcon = L.divIcon({
      className: 'hub-marker',
      html: `<div class="hub-core"></div><div class="hub-ring"></div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });
    L.marker(HUB_COORDS, { icon: hubIcon }).addTo(markersRef.current);

    // Filter to latest threats or active packets
    const active = packets.slice(0, 8);

    active.forEach((p, i) => {
      const source = COUNTRY_COORDS[p.country] || [20 + (i * 5), -80 + (i * 20)];
      const type = p.type || 'normal';
      const color = type === 'alert' ? '#ef4444' : type === 'suspicious' ? '#facc15' : '#00ffc3';
      
      // 1. Draw The Attack/Traffic Line (Arc)
      // Using a simple curved line logic (midpoint offset)
      const latlngs = [
          source,
          [(source[0] + HUB_COORDS[0]) / 2 + 5, (source[1] + HUB_COORDS[1]) / 2 + 5], // Midpoint curve
          HUB_COORDS
      ];

      L.polyline(latlngs, {
        color: color,
        weight: 1.5,
        opacity: 0.3,
        dashArray: '5, 10',
        lineCap: 'round',
        className: 'vector-line'
      }).addTo(vectorsRef.current);

      // 2. The Moving Ingress Particle
      const particleIcon = L.divIcon({
        className: 'ingress-particle',
        html: `<div class="particle-head" style="background: ${color}; box-shadow: 0 0 10px ${color}"></div>`,
        iconSize: [10, 10],
      });

      // Special Animated Layer for the particle flow
      // (For now, we pulse the source to indicate connection)
      const srcIcon = L.divIcon({
        className: 'source-marker',
        html: `<div class="source-dot" style="background: ${color}"></div><div class="source-pulse" style="border-color: ${color}"></div>`,
        iconSize: [20, 20]
      });
      L.marker(source, { icon: srcIcon }).addTo(markersRef.current);
    });
  }, [packets]);

  return (
    <div className="map-view-container" style={{ position: 'relative', width: '100%', height: '340px', background: 'var(--bg)', border: '1px solid var(--card-border)', borderRadius: '16px', overflow: 'hidden' }}>
      {/* TACTICAL OVERLAYS */}
      <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 10, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="card" style={{ padding: '10px 15px', background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 10 }}>
           <div style={{ fontSize: 9, fontWeight: 900, color: 'var(--cyan)', textTransform: 'uppercase', marginBottom: 4 }}>Ingress Streams</div>
           <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: 'var(--text-main)' }}>{packets.length}</span>
              <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>ACTIVE</span>
           </div>
        </div>
        <div className="card" style={{ padding: '10px 15px', background: 'var(--card)', border: '1px solid var(--s-alert)', borderRadius: 10 }}>
           <div style={{ fontSize: 9, fontWeight: 900, color: 'var(--s-alert)', textTransform: 'uppercase', marginBottom: 4 }}>Global Severity</div>
           <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--text-main)' }}>{packets.some(p => p.type === 'alert') ? 'CRITICAL' : 'STABLE'}</div>
        </div>
      </div>

      <div className="grid-overlay" />
      <div className="scan-line" />

      {/* LEAFLET CONTAINER */}
      <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} />

      <style>{`
        .grid-overlay {
          position: absolute; inset: 0;
          background-image: linear-gradient(rgba(0, 255, 195, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 195, 0.02) 1px, transparent 1px);
          background-size: 20px 20px; z-index: 1; pointer-events: none;
        }

        .scan-line {
          position: absolute; top:0; left:0; width:100%; height:100%;
          background: linear-gradient(to bottom, transparent, rgba(0, 255, 195, 0.04), transparent);
          background-size: 100% 200%;
          animation: scanLine 10s linear infinite;
          z-index: 2; pointer-events: none;
        }

        @keyframes scanLine { 0% { background-position: 0 0%; } 100% { background-position: 0 100%; } }

        /* VECTORS */
        .vector-line {
            stroke-dasharray: 10;
            animation: dashFlow 15s linear infinite;
        }
        @keyframes dashFlow { from { stroke-dashoffset: 200; } to { stroke-dashoffset: 0; } }

        /* HUB MARKER */
        .hub-marker { display:flex; align-items:center; justify-content:center; }
        .hub-core { width:10px; height:10px; background:var(--cyan); border-radius:50%; box-shadow:0 0 15px var(--cyan); z-index:2; }
        .hub-ring { position:absolute; width:100%; height:100%; border:2px dashed var(--cyan); border-radius:50%; animation: rotateHub 10s linear infinite; opacity: 0.4; }
        @keyframes rotateHub { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }

        /* SOURCE MARKER */
        .source-dot { width:6px; height:6px; border-radius:50%; }
        .source-pulse { position:absolute; width:100%; height:100%; border:1px solid; border-radius:50%; animation: srcPulse 2s ease-out infinite; }
        @keyframes srcPulse { 0% { transform:scale(0.2); opacity:1; } 100% { transform:scale(3); opacity:0; } }
      `}</style>
    </div>
  );
}