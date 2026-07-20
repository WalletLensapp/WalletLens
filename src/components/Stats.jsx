export default function Stats() {
  const card = {
    background: "#111",
    border: "1px solid #222",
    borderRadius: "16px",
    padding: "25px",
    textAlign: "center",
    color: "#fff",
    flex: "1",
    minWidth: "180px",
  };

  return (
    <section
      style={{
        background: "#0b0b0b",
        padding: "40px 20px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <div style={card}>
          <h2>25K+</h2>
          <p>Tracked Wallets</p>
        </div>

        <div style={card}>
          <h2>1.2M+</h2>
          <p>Transactions</p>
        </div>

        <div style={card}>
          <h2>99.9%</h2>
          <p>Uptime</p>
        </div>
      </div>
    </section>
  );
}
