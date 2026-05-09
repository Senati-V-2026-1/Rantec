function AlertMessage({ variant = "info", message }) {
  const alertClass = variant === "success" ? "alert-success" : "alert-error";

  return (
    <div className={`alert ${alertClass}`}>
      <strong>{variant.toUpperCase()}:</strong> {message}
    </div>
  );
}

export default AlertMessage;
