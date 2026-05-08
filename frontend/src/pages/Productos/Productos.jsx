import { useState, useEffect } from "react";
import { getProductos, deleteProducto, createProducto, updateProducto } from "../../services/productos.service.js";
import { getCategorias } from "../../services/categorias.service.js";
import { useAuth } from "../../context/AuthContext";

const initialForm = { nombre: "", descripcion: "", marca: "", precio: "", stock: "", categoria: "" };

function Productos() {
  const { usuario } = useAuth();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const cargarProductos = async () => {
    try {
      const res = await getProductos();
      if (Array.isArray(res)) {
        setProductos(res);
      } else {
        console.error("Los datos de productos no son un array:", res);
        setProductos([]);
      }
    } catch (err) {
      setError("Error al cargar productos");
      setProductos([]);
    } finally {
      setLoading(false);
    }
  };

  const cargarCategorias = async () => {
    try {
      const res = await getCategorias();
      if (Array.isArray(res)) {
        setCategorias(res);
      } else {
        console.error("Los datos de categorías no son un array:", res);
        setCategorias([]);
      }
    } catch (err) {
      console.error("Error al cargar categorías");
      setCategorias([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateProducto(editId, form);
      } else {
        await createProducto(form);
      }
      setForm(initialForm);
      setEditId(null);
      setShowForm(false);
      cargarProductos();
    } catch (err) {
      alert("Error al guardar producto");
    }
  };

  const handleEdit = (p) => {
    setForm({ 
      nombre: p.nombre, 
      descripcion: p.descripcion || "", 
      marca: p.marca || "", 
      precio: p.precio, 
      stock: p.stock, 
      categoria: p.categoria?._id || p.categoria || "" 
    });
    setEditId(p._id);
    setShowForm(true);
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

  const handleToggleActivo = async (p) => {
    if (usuario?.rol !== "admin") return;
    try {
      await updateProducto(p._id, { activo: !p.activo });
      cargarProductos();
    } catch (err) {
      alert("Error al actualizar estado del producto");
    }
  };

  useEffect(() => {
    cargarProductos();
    cargarCategorias();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Cargando...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  const btnStyle = {
    background: "#444",
    border: "none",
    borderRadius: "3px",
    padding: "5px 10px",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "sans-serif"
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>Productos</h2>
        {usuario?.rol === "admin" && (
          <button 
            onClick={() => { setShowForm(!showForm); setForm(initialForm); setEditId(null); }} 
            style={{ padding: "8px 16px", background: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            {showForm ? "Cancelar" : "+ Nuevo Producto"}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "#222", padding: "20px", borderRadius: "8px", marginBottom: "20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <h3 style={{ gridColumn: "1/-1" }}>{editId ? "Editar Producto" : "Nuevo Producto"}</h3>
          <input placeholder="Nombre *" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required style={{ padding: "8px" }} />
          <input placeholder="Marca" value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} style={{ padding: "8px" }} />
          <input placeholder="Precio *" type="number" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} required style={{ padding: "8px" }} />
          <input placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} style={{ padding: "8px" }} />
          <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} style={{ padding: "8px" }}>
            <option value="">Selecciona una categoría</option>
            {Array.isArray(categorias) && categorias.map((c) => (
              <option key={c._id} value={c._id}>{c.nombre}</option>
            ))}
          </select>
          <input placeholder="Descripción" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} style={{ padding: "8px" }} />
          <button type="submit" style={{ gridColumn: "1/-1", padding: "10px", background: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            {editId ? "Actualizar" : "Guardar"}
          </button>
        </form>
      )}

      <table style={{ width: "100%", borderCollapse: "collapse", color: "#eee" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #444", textAlign: "left" }}>
            <th style={{ padding: "12px" }}>Nombre</th>
            <th style={{ padding: "12px" }}>Marca</th>
            <th style={{ padding: "12px" }}>Precio</th>
            <th style={{ padding: "12px" }}>Stock</th>
            <th style={{ padding: "12px" }}>Categoría</th>
            <th style={{ padding: "12px" }}>Activo</th>
            {/* Sin texto de Acciones */}
            {usuario?.rol === "admin" && <th></th>}
          </tr>
        </thead>
        <tbody>
          {Array.isArray(productos) && productos.map((p) => (
            <tr key={p._id} style={{ borderBottom: "1px solid #333" }}>
              <td style={{ padding: "12px" }}>{p.nombre}</td>
              <td style={{ padding: "12px" }}>{p.marca}</td>
              <td style={{ padding: "12px" }}>S/ {p.precio}</td>
              <td style={{ padding: "12px" }}>{p.stock}</td>
              <td style={{ padding: "12px" }}>{p.categoria?.nombre || p.categoria}</td>
              <td style={{ padding: "12px", textAlign: "center" }}>
                <input 
                  type="checkbox" 
                  checked={!!p.activo} 
                  onChange={() => handleToggleActivo(p)} 
                  disabled={usuario?.rol !== "admin"}
                  style={{ cursor: usuario?.rol === "admin" ? "pointer" : "default", transform: "scale(1.5)" }}
                  title={usuario?.rol === "admin" ? "Cambiar estado" : "Solo los admins pueden cambiar esto"}
                />
              </td>
              
              {usuario?.rol === "admin" && (
                <td style={{ padding: "12px", display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                  <button 
                    onClick={() => handleEdit(p)} 
                    style={{ ...btnStyle, color: "#1e90ff" }}
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(p._id)} 
                    style={{ ...btnStyle, color: "#ff0000" }}
                  >
                    Eliminar
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {productos.length === 0 && <p style={{ marginTop: "20px" }}>No hay productos registrados.</p>}
    </div>
  );
}

export default Productos;