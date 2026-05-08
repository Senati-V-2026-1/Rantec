function ConfirmModal({ show, title, message, onCancel, onConfirm, loading }) {
  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="card" style={{
        maxWidth: '400px',
        width: '100%',
        margin: 'var(--spacing-lg)',
        boxShadow: 'var(--shadow-lg)'
      }}>
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
        </div>
        <div style={{ padding: 'var(--spacing-lg)' }}>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{message}</p>
        </div>
        <div style={{
          padding: 'var(--spacing-lg)',
          borderTop: '1px solid var(--color-border)',
          display: 'flex',
          gap: 'var(--spacing-sm)',
          justifyContent: 'flex-end'
        }}>
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancelar
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? "Procesando..." : "Eliminar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
