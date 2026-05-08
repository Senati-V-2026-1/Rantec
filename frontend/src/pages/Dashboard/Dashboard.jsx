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
      <div>
        <div>Cargando dashboard...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div>
        <h1>Dashboard - Sistema POS</h1>
        <p>Bienvenido, {usuario?.nombre || 'Usuario'}</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div>
          <p>{error}</p>
          <button onClick={() => setError("")}>Cerrar</button>
        </div>
      )}

      {/* Estadísticas Cards */}
      <div>
        {/* Ventas Totales */}
        <div>
          <h3>Ventas Totales</h3>
          <p>{resumen.totalVentas}</p>
        </div>

        {/* Ingresos Totales */}
        <div>
          <h3>Ingresos Totales</h3>
          <p>{formatCurrency(resumen.ingresosTotales)}</p>
        </div>

        {/* Productos Registrados */}
        <div>
          <h3>Productos Registrados</h3>
          <p>{resumen.totalProductos}</p>
        </div>

        {/* Stock Bajo */}
        <div>
          <h3>Stock Bajo</h3>
          <p>{resumen.productosConStockBajo}</p>
          <small>Menos de 10 unidades</small>
        </div>
      </div>

      {/* Ventas Recientes */}
      <div>
        <h2>Últimas Ventas</h2>

        {ventasRecientes.length === 0 ? (
          <div>
            <p>No hay ventas registradas aún</p>
          </div>
        ) : (
          <table border="1" cellPadding="10">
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
        )}
      </div>
    </div>
  );
}

export default Dashboard;