require("dotenv").config();

const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,
    app: "WalletLens Backend",
    status: "Running",
    version: "1.0.0"
  });
});

app.get("/funding-wallets", (req, res) => {
  const data = JSON.parse(
    fs.readFileSync("./data/fundingWallets.json", "utf8")
  );

  res.json(data);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("==================================");
  console.log("?? WalletLens Backend Started");
  console.log("?? http://localhost:" + PORT);
  console.log("==================================");
});
