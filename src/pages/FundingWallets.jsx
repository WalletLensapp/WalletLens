import { useState } from "react";
import PrimaryButton from "../components/PrimaryButton";

export default function FundingWallets() {
  const [wallets] = useState([
    {
      id: 1,
      wallet: "Dv34prGm2BT7Ph2n6qKLgzeLgjnii87RJJ7Db6ZQQvKM",
      label: "Main Funding Wallet",
      status: "Active"
    }
  ]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px"
        }}
      >
        <div>
          <h1 style={{ color: "#fff", margin: 0 }}>
            Funding Wallets
          </h1>

          <p style={{ color: "#94A3B8" }}>
            Manage all funding wallets
          </p>
        </div>

        <PrimaryButton>
          + Add Wallet
        </PrimaryButton>
      </div>

      <div
        style={{
          background: "#111827",
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid #1F2937"
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >
          <thead style={{ background: "#0F172A" }}>
            <tr>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Wallet</th>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Label</th>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Status</th>
            </tr>
          </thead>

          <tbody>
            {wallets.map((item) => (
              <tr key={item.id}>
                <td style={{ padding: "16px", color: "#CBD5E1", fontFamily: "monospace" }}>
                  {item.wallet}
                </td>

                <td style={{ padding: "16px", color: "#fff" }}>
                  {item.label}
                </td>

                <td style={{ padding: "16px", color: "#22C55E" }}>
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
