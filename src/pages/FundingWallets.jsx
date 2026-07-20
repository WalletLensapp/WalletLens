import { useState } from "react";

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

        <button
          style={{
            background: "#14F195",
            color: "#000",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          + Add Wallet
        </button>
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
          <thead
            style={{
              background: "#0F172A"
            }}
          >
            <tr>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Wallet</th>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Label</th>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Status</th>
              <th style={{ padding: "16px", color: "#fff", textAlign: "left" }}>Action</th>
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

                <td style={{ padding: "16px" }}>
                  <span
                    style={{
                      background: "#14532D",
                      color: "#22C55E",
                      padding: "6px 12px",
                      borderRadius: "20px"
                    }}
                  >
                    {item.status}
                  </span>
                </td>

                <td style={{ padding: "16px" }}>
                  <button
                    style={{
                      background: "#DC2626",
                      color: "#fff",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "8px",
                      cursor: "pointer"
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
