import { motion } from "framer-motion";

export default function PrimaryButton({
  children,
  onClick,
  style = {},
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 30px rgba(20,241,149,.45)",
      }}
      whileTap={{ scale: .96 }}
      onClick={onClick}
      style={{
        background: "linear-gradient(135deg,#14F195,#00C27A)",
        color: "#04120D",
        border: "none",
        padding: "13px 22px",
        borderRadius: "14px",
        fontWeight: 700,
        cursor: "pointer",
        transition: ".25s",
        ...style,
      }}
    >
      {children}
    </motion.button>
  );
}
