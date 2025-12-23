import { NavLink } from "react-router-dom";
import { LayoutDashboard, DollarSign, BarChart3 } from "lucide-react";
import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">VM</h2>

      <nav>
        <NavLink to="/dashboard" end>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/dashboard/sales">
          <DollarSign size={18} />
          Sales
        </NavLink>

        <NavLink to="/dashboard/analytics">
          <BarChart3 size={18} />
          Analytics
        </NavLink>
      </nav>
    </aside>
  );
}
