import {
  LayoutDashboard,
  Wallet,
  Search,
  Rocket,
  Activity,
  BarChart3,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Funding Wallets", path: "/funding-wallets", icon: Wallet },
  { name: "Fresh Wallets", path: "/fresh-wallets", icon: Search },
  { name: "Token Launches", path: "/token-launches", icon: Rocket },
  { name: "Activity Logs", path: "/activity-logs", icon: Activity },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "270px",
        background: "#050816",
        color: "#fff",
        minHeight: "100vh",
        padding: "24px",
        borderRight: "1px solid #1E293B",
      }}
    >
      <h2
        style={{
          color: "#14F195",
          marginBottom: "35px",
          fontSize: "24px",
          fontWeight: "700",
        }}
      >
        WalletLens
      </h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "14px 16px",
                borderRadius: "14px",
                textDecoration: "none",
                color: isActive ? "#14F195" : "#CBD5E1",
                background: isActive ? "#111827" : "transparent",
                transition: "all .25s ease",
                fontWeight: 600,
              })}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
