export default function Card({ title, value, children }) {
  return (
    <div
      style={{
        background: "linear-gradient(180deg,#111827,#0F172A)",
        border: "1px solid #1E293B",
        borderRadius: "18px",
        padding: "22px",
        transition: "all .25s ease",
        boxShadow: "0 10px 30px rgba(0,0,0,.25)",
      }}
    >
      {title && (
        <div
          style={{
            color: "#94A3B8",
            fontSize: "13px",
            marginBottom: "10px",
          }}
        >
          {title}
        </div>
      )}

      {value && (
        <div
          style={{
            color: "#14F195",
            fontSize: "34px",
            fontWeight: "700",
            marginBottom: "8px",
          }}
        >
          {value}
        </div>
      )}

      {children}
    </div>
  );
}
