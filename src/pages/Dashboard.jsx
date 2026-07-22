import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {

  const [health, setHealth] = useState("Checking...");
  const [cards] = useState([
    ["Funding Wallets","Waiting for live data..."],
    ["Fresh Wallets","Waiting for live data..."],
    ["Token Launches","Waiting for live data..."],
    ["AI Alerts","Waiting for live data..."],
  ]);

  useEffect(() => {
    api.get("/health")
      .then(res => {
        setHealth("Backend Connected ?");
        console.log(res.data);
      })
      .catch(() => {
        setHealth("Backend Offline ?");
      });
  }, []);

  return (
    <div>

      <h1 style={{
        color:"#fff",
        fontSize:"34px",
        fontWeight:"700"
      }}>
        WalletLens AI
      </h1>

      <p style={{
        color:"#94A3B8",
        marginBottom:"30px"
      }}>
        {health}
      </p>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",
        gap:"20px"
      }}>

        {cards.map(([title,value])=>(
          <div
            key={title}
            style={{
              background:"#111827",
              border:"1px solid #1E293B",
              borderRadius:"18px",
              padding:"24px"
            }}
          >
            <div style={{
              color:"#94A3B8",
              marginBottom:"10px"
            }}>
              {title}
            </div>

            <div style={{
              color:"#14F195",
              fontWeight:"700"
            }}>
              {value}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
