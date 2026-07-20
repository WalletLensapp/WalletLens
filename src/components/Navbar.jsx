export default function Navbar() {
  return (
    <nav style={{
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      padding:"20px 40px",
      background:"#0b0b0b",
      borderBottom:"1px solid #222"
    }}>
      <h2 style={{color:"#fff",margin:0}}>WalletLens</h2>

      <div style={{display:"flex",gap:"20px"}}>
        <a href="#" style={{color:"#fff",textDecoration:"none"}}>Home</a>
        <a href="#" style={{color:"#fff",textDecoration:"none"}}>Dashboard</a>
        <a href="#" style={{color:"#fff",textDecoration:"none"}}>Features</a>
      </div>
    </nav>
  );
}
