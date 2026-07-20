import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Dashboard from "./pages/Dashboard";
import FundingWallets from "./pages/FundingWallets";
import FreshWallets from "./pages/FreshWallets";
import TokenLaunches from "./pages/TokenLaunches";
import ActivityLogs from "./pages/ActivityLogs";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/funding-wallets" element={<FundingWallets />} />
        <Route path="/fresh-wallets" element={<FreshWallets />} />
        <Route path="/token-launches" element={<TokenLaunches />} />
        <Route path="/activity-logs" element={<ActivityLogs />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  );
}
