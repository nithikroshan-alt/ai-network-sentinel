import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>NTD</h2>

      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/packets">Packets</NavLink>
      <NavLink to="/alerts">Alerts</NavLink>
      <NavLink to="/map">Threat Map</NavLink>

      {/* NEW */}
      <NavLink to="/analytics">Analytics</NavLink>
      <NavLink to="/logs">Logs</NavLink>
      <NavLink to="/live">Live Monitor</NavLink>
      <NavLink to="/settings">Settings</NavLink>
    </div>
  );
}