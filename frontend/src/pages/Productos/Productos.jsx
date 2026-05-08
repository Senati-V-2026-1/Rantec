import { useState, useEffect } from "react";
import { getProductos, deleteProducto } from "../../services/productos.service.js";
import { useAuth } from "../../context/AuthContext";

function Productos() {
  const { usuario } = useAuth();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarProductos = async () => {
    try {
      const res = await getProductos();
      setProductos(res.data);
    } catch (err) {
      setError("Error al cargar productos");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar producto?")) return;
    try {
      await deleteProducto(id);
      cargarProductos();
    } catch (err) {
      alert("Error al eliminar producto");
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Cargando...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Productos</h2>
      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Marca</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Categoría</th>
            <th>Activo</th>
            {usuario?.rol === "admin" && <th>Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p._id}>
              <td>{p.nombre}</td>
              <td>{p.marca}</td>
              <td>S/ {p.precio}</td>
              <td>{p.stock}</td>
              <td>{typeof p.categoria === "object" ? p.categoria?.nombre : p.categoria}</td>
              <td>{p.activo ? "✅" : "❌"}</td>
              {usuario?.rol === "admin" && (
                <td>
                  <button onClick={() => handleDelete(p._id)} style={{ color: "red" }}>
                    Eliminar
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {productos.length === 0 && <p>No hay productos registrados.</p>}
    </div>
  );
}

export default Productos;