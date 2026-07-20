import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Funding Wallets", path: "/funding-wallets" },
  { name: "Fresh Wallets", path: "/fresh-wallets" },
  { name: "Token Launches", path: "/token-launches" },
  { name: "Activity Logs", path: "/activity-logs" },
  { name: "Analytics", path: "/analytics" },
  { name: "Settings", path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "260px",
        background: "#0B1120",
        color: "#fff",
        minHeight: "100vh",
        padding: "20px",
        borderRight: "1px solid #1e293b",
      }}
    >
      <h2 style={{ marginBottom: "30px", color: "#14F195" }}>
        WalletLens
      </h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              color: isActive ? "#14F195" : "#cbd5e1",
              textDecoration: "none",
              padding: "12px 16px",
              borderRadius: "10px",
              background: isActive ? "#111827" : "transparent",
              transition: "0.2s",
              fontWeight: "600",
            })}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
