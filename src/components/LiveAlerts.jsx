export default function LiveAlerts() {
  return (
    <div
      style={{
        background:"#111827",
        border:"1px solid #1E293B",
        borderRadius:"18px",
        marginTop:"28px",
        overflow:"hidden"
      }}
    >
      <div
        style={{
          padding:"18px 22px",
          borderBottom:"1px solid #1E293B",
          color:"#fff",
          fontWeight:"700",
          fontSize:"18px"
        }}
      >
        Live Funding Alerts
      </div>

      <div
        style={{
          padding:"40px",
          textAlign:"center",
          color:"#94A3B8"
        }}
      >
        Waiting for live funding data...
      </div>
    </div>
  );
}
