export default function SystemStatus() {
  const items = [
    ["ANKR RPC", "Disconnected", "#EF4444"],
    ["Database", "Disconnected", "#EF4444"],
    ["Funding Scanner", "Stopped", "#F59E0B"],
    ["AI Engine", "Offline", "#64748B"],
  ];

  return (
    <div
      style={{
        marginTop: "28px",
        background: "#111827",
        border: "1px solid #1E293B",
        borderRadius: "18px",
        padding: "24px",
      }}
    >
      <h2 style={{ color: "#fff", marginBottom: "20px" }}>
        System Status
      </h2>

      {items.map(([name, status, color]) => (
        <div
          key={name}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: "1px solid #1E293B",
          }}
        >
          <span style={{ color: "#CBD5E1" }}>{name}</span>

          <span
            style={{
              color: color,
              fontWeight: "700",
            }}
          >
            {status}
          </span>
        </div>
      ))}
    </div>
  );
}
