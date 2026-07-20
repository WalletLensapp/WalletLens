export default function DashboardPreview() {
  return (
    <section style={{padding:"80px 20px",background:"#0F172A",color:"#fff"}}>
      <div style={{maxWidth:"1100px",margin:"auto"}}>
        <h2 style={{textAlign:"center",fontSize:"40px"}}>
          Live Dashboard Preview
        </h2>

        <table style={{width:"100%",marginTop:"40px",borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th align="left">Wallet</th>
              <th align="left">Funding</th>
              <th align="left">Status</th>
              <th align="left">Token</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>8Xh...Pq9</td>
              <td>120 SOL</td>
              <td>Monitoring</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>5Fd...Lm2</td>
              <td>85 SOL</td>
              <td>Token Found</td>
              <td>WLENS</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
