export default function Topbar() {
  return (
    <header
      style={{
        height: "70px",
        background: "#111827",
        borderBottom: "1px solid #1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        color: "#fff",
      }}
    >
      <div>
        <h3 style={{ margin: 0 }}>WalletLens Dashboard</h3>
        <small style={{ color: "#9ca3af" }}>
          Solana Fresh Wallet Monitoring
        </small>
      </div>

      <div
        style={{
          background: "#14F195",
          color: "#000",
          padding: "8px 16px",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        LIVE
      </div>
    </header>
  );
}
