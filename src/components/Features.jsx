export default function Features() {
  return (
    <section style={{padding:"80px 20px",background:"#0B1120",color:"#fff",textAlign:"center"}}>
      <h2 style={{fontSize:"40px"}}>Why WalletLens?</h2>
      <p style={{color:"#94A3B8",marginTop:"15px"}}>
        Discover smart wallets before everyone else.
      </p>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
        gap:"20px",
        marginTop:"50px",
        maxWidth:"1100px",
        marginInline:"auto"
      }}>
        <div style={{background:"#111827",padding:"25px",borderRadius:"16px"}}>Fresh Wallet Detection</div>
        <div style={{background:"#111827",padding:"25px",borderRadius:"16px"}}>Instant Alerts</div>
        <div style={{background:"#111827",padding:"25px",borderRadius:"16px"}}>Live Monitoring</div>
        <div style={{background:"#111827",padding:"25px",borderRadius:"16px"}}>Smart Analytics</div>
      </div>
    </section>
  );
}
