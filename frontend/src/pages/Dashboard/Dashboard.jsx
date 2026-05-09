import { useState, useEffect } from "react";
import { getDashboardResumen, getVentasRecientes } from "../../services/dashboard.service";
import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { usuario } = useAuth();
  const [resumen, setResumen] = useState({
    totalVentas: 0,
    ingresosTotales: 0,
    totalProductos: 0,
    productosConStockBajo: 0
  });
  const [ventasRecientes, setVentasRecientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarResumen = async () => {
    try {
      const response = await getDashboardResumen();
      if (response.success) {
        setResumen(response.data);
      }
    } catch (err) {
      console.error("Error al cargar resumen:", err);
      setError("Error al cargar estadísticas");
    }
  };

  const cargarVentasRecientes = async () => {
    try {
      const response = await getVentasRecientes();
      if (response.success) {
        setVentasRecientes(response.data);
      }
    } catch (err) {
      console.error("Error al cargar ventas recientes:", err);
    }
  };

  const cargarDatos = async () => {
    setLoading(true);
    await Promise.all([cargarResumen(), cargarVentasRecientes()]);
    setLoading(false);
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Cargando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-welcome">
        <h1>Dashboard - Sistema POS</h1>
        <p>Bienvenido de vuelta, {usuario?.nombre || 'Usuario'}</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="alert alert-error">
          <p>{error}</p>
          <button onClick={() => setError("")} className="btn btn-ghost btn-sm">
            Cerrar
          </button>
        </div>
      )}

      {/* Estadísticas Cards */}
      <div className="dashboard-stats">
        {/* Ventas Totales */}
        <div className="stat-card">
          <div className="stat-card-title">Ventas Totales</div>
          <div className="stat-card-value">{resumen.totalVentas}</div>
        </div>

        {/* Ingresos Totales */}
        <div className="stat-card">
          <div className="stat-card-title">Ingresos Totales</div>
          <div className="stat-card-value">{formatCurrency(resumen.ingresosTotales)}</div>
        </div>

        {/* Productos Registrados */}
        <div className="stat-card">
          <div className="stat-card-title">Productos Registrados</div>
          <div className="stat-card-value">{resumen.totalProductos}</div>
        </div>

        {/* Stock Bajo */}
        <div className="stat-card">
          <div className="stat-card-title">Productos con Stock Bajo</div>
          <div className="stat-card-value">{resumen.productosConStockBajo}</div>
          <small style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
            Menos de 10 unidades
          </small>
        </div>
      </div>

      {/* Ventas Recientes */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Últimas Ventas</h2>
        </div>

        {ventasRecientes.length === 0 ? (
          <div className="loading">
            <p>No hay ventas registradas aún</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio Unit.</th>
                  <th>Descuento</th>
                  <th>Total</th>
                  <th>Método Pago</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {ventasRecientes.map((venta) => (
                  <tr key={venta._id}>
                    <td>{venta.producto?.nombre || 'Producto no encontrado'}</td>
                    <td>{venta.cantidad}</td>
                    <td>{formatCurrency(venta.precio)}</td>
                    <td>{venta.descuento || 0}%</td>
                    <td>{formatCurrency(venta.total)}</td>
                    <td>{venta.metodoPago}</td>
                    <td>{formatDate(venta.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;