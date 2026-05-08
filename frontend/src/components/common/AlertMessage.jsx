function AlertMessage({ variant = "info", message }) {
  const color = {
    success: "#28a745",
    danger: "#dc3545",
    warning: "#ffc107",
    info: "#0d6efd",
  }[variant] || "#0d6efd";

  return (
    <div
      style={{
        background: "rgba(30, 41, 59, 0.92)",
        border: `1px solid ${color}`,
        borderRadius: 12,
        padding: "14px 18px",
        color: "#f8f9fa",
        boxShadow: "0 18px 50px rgba(0,0,0,0.14)",
        marginBottom: 20,
        textAlign: "left",
      }}
    >
      <strong style={{ color }}>{variant.toUpperCase()}:</strong> {message}
    </div>
  );
}

export default AlertMessage;
