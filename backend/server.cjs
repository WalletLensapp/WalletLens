require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/", (req, res) => {
  res.json({
    app: "WalletLens API",
    status: "Running",
  });
});

app.get("/api/dashboard", async (req, res) => {
  try {
    const funding = await pool.query("SELECT COUNT(*) FROM funding_wallets");
    const fresh = await pool.query("SELECT COUNT(*) FROM fresh_wallets");
    const launches = await pool.query("SELECT COUNT(*) FROM token_launches");

    const active = await pool.query(
      "SELECT COUNT(*) FROM fresh_wallets WHERE monitor_status='monitoring' AND monitor_until > NOW()"
    );

    res.json({
      fundingWallets: Number(funding.rows[0].count),
      freshWallets: Number(fresh.rows[0].count),
      tokenLaunches: Number(launches.rows[0].count),
      activeMonitoring: Number(active.rows[0].count),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/funding-wallets", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM funding_wallets ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/funding-wallets", async (req, res) => {
  try {
    const { wallet_address } = req.body;

    const result = await pool.query(
      "INSERT INTO funding_wallets(wallet_address) VALUES($1) RETURNING *",
      [wallet_address]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/funding-wallets/:id", async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM funding_wallets WHERE id=$1",
      [req.params.id]
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("🚀 WalletLens API running on http://localhost:" + PORT);
});
