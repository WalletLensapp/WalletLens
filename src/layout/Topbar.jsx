import { Search, Bell, Wifi } from "lucide-react";

export default function Topbar() {
  return (
    <header
      style={{
        height: "72px",
        background: "#0B1120",
        borderBottom: "1px solid #1E293B",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          background: "#111827",
          border: "1px solid #1E293B",
          borderRadius: "12px",
          padding: "10px 16px",
          width: "380px",
        }}
      >
        <Search size={18} color="#94A3B8" />
        <input
          placeholder="Search wallet, token..."
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "#fff",
            fontSize: "14px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#111827",
            border: "1px solid #1E293B",
            padding: "8px 14px",
            borderRadius: "12px",
          }}
        >
          <Wifi size={16} color="#22C55E" />
          <span style={{ color: "#22C55E", fontSize: "13px" }}>
            ANKR Connected
          </span>
        </div>

        <Bell color="#CBD5E1" />

        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            background: "#14F195",
            color: "#050816",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "700",
          }}
        >
          WL
        </div>
      </div>
    </header>
  );
}
