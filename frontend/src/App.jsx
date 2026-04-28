import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Dashboard from "./pages/Dashboard";
import Packets from "./pages/Packets";
import Alerts from "./pages/Alerts";
import MapPage from "./pages/MapPage";
import Analytics from "./pages/Analytics";
import Logs from "./pages/Logs";
import Live from "./pages/Live";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Layout from "./layout/Layout";

export default function App() {
  const [authenticated, setAuthenticated] = useState(!!localStorage.getItem("ntd_username"));

  const handleLogout = () => {
    localStorage.removeItem("ntd_username");
    setAuthenticated(false);
  };

  // 🛡️ RE-ADDING THE GOOGLE PROVIDER (VERIFIED ID)
  const GOOGLE_CLIENT_ID = "1090900173972-vl2h96u4uoodaonq1g317flkgj0nsetd.apps.googleusercontent.com"; 

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={() => setAuthenticated(true)} />} />
          
          <Route path="/" element={authenticated ? <Layout /> : <Navigate to="/login" replace />}>
            <Route index element={<Dashboard />} />
            <Route path="packets" element={<Packets />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="map" element={<MapPage />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="logs" element={<Logs />} />
            <Route path="live" element={<Live />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}