export default function Hero() {
  return (
    <section style={{
      minHeight:"80vh",
      display:"flex",
      flexDirection:"column",
      justifyContent:"center",
      alignItems:"center",
      background:"#050816",
      color:"#fff",
      textAlign:"center",
      padding:"40px"
    }}>
      <h1 style={{fontSize:"56px"}}>
        Track Smart Wallets
        <br/>
        Before Everyone Else
      </h1>

      <p style={{
        color:"#9CA3AF",
        maxWidth:"650px",
        marginTop:"20px"
      }}>
        WalletLens helps traders discover fresh wallets before token launches.
      </p>

      <button style={{
        marginTop:"30px",
        background:"#14F195",
        color:"#000",
        border:"none",
        padding:"15px 30px",
        borderRadius:"12px",
        fontWeight:"bold"
      }}>
        Launch Dashboard
      </button>
    </section>
  );
}
