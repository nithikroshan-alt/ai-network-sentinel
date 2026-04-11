import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import Packets from "./pages/Packets";
import Alerts from "./pages/Alerts";
import MapPage from "./pages/MapPage";

// NEW
import Analytics from "./pages/Analytics";
import Logs from "./pages/Logs";
import Live from "./pages/Live";
import Settings from "./pages/Settings";


import "./styles.css";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/packets" element={<Packets />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/map" element={<MapPage />} />

          {/* NEW */}
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/live" element={<Live />} />
          <Route path="/settings" element={<Settings />} />
          
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}