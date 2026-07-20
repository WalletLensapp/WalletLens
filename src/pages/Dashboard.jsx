import { useEffect, useState } from "react";
import { getDashboard } from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch(console.error);
  }, []);

  const card = {
    background: "#111827",
    border: "1px solid #1F2937",
    borderRadius: "16px",
    padding: "24px",
    color: "#fff",
  };

  if (!data) {
    return <h2 style={{ color: "#fff" }}>Loading...</h2>;
  }

  return (
    <div>
      <h1 style={{ color: "#fff", marginBottom: "25px" }}>
        WalletLens Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "20px",
        }}
      >
        <div style={card}>
          <h3>Funding Wallets</h3>
          <h1>{data.fundingWallets}</h1>
        </div>

        <div style={card}>
          <h3>Fresh Wallets</h3>
          <h1>{data.freshWallets}</h1>
        </div>

        <div style={card}>
          <h3>Token Launches</h3>
          <h1>{data.tokenLaunches}</h1>
        </div>

        <div style={card}>
          <h3>Active Monitoring</h3>
          <h1>{data.activeMonitoring}</h1>
        </div>
      </div>
    </div>
  );
}
