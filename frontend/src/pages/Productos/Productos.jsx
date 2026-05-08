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

  useEffect(() => {
    cargarProductos();
    cargarCategorias();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre.trim() || !form.precio || !form.stock) {
      alert("Nombre, precio y stock son obligatorios");
      return;
    }

    try {
      if (editId) {
        await updateProducto(editId, form);
        alert("Producto actualizado correctamente");
      } else {
        await createProducto(form);
        alert("Producto creado correctamente");
      }

      setForm(initialForm);
      setEditId(null);
      setShowForm(false);
      cargarProductos();
    } catch (error) {
      console.error("Error:", error);
      alert("Error al guardar producto: " + error.message);
    }
  };

  const handleEdit = (producto) => {
    setForm({
      nombre: producto.nombre,
      descripcion: producto.descripcion || "",
      marca: producto.marca || "",
      precio: producto.precio,
      stock: producto.stock,
      categoria: producto.categoria?._id || "",
    });
    setEditId(producto._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Estás seguro de eliminar este producto?")) return;

    try {
      await deleteProducto(id);
      alert("Producto eliminado correctamente");
      cargarProductos();
    } catch (error) {
      console.error("Error:", error);
      alert("Error al eliminar producto: " + error.message);
    }
  };

  const handleNewProducto = () => {
    setForm(initialForm);
    setEditId(null);
    setShowForm(!showForm);
  };

  if (loading) {
    return <div className="loading">Cargando productos...</div>;
  }

  return (
    <div className="productos-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestión de Productos</h1>
          <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
            Administra el inventario de productos de tu tienda.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleNewProducto}
        >
          {showForm ? "Cancelar" : "Nuevo producto"}
        </button>
      </div>

      <div className="productos-layout">
        {showForm && (
          <div className="productos-form-card">
            <h3 className="productos-form-title">
              {editId ? "Editar Producto" : "Crear Nuevo Producto"}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              <div className="form-group">
                <label className="form-label">Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  className="form-input"
                  placeholder="Nombre del producto"
                  value={form.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Descripción</label>
                <textarea
                  name="descripcion"
                  className="form-textarea"
                  placeholder="Descripción del producto"
                  value={form.descripcion}
                  onChange={handleChange}
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Marca</label>
                <input
                  type="text"
                  name="marca"
                  className="form-input"
                  placeholder="Marca del producto"
                  value={form.marca}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Precio *</label>
                  <input
                    type="number"
                    name="precio"
                    className="form-input"
                    placeholder="0.00"
                    value={form.precio}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    className="form-input"
                    placeholder="0"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Categoría</label>
                <select
                  name="categoria"
                  className="form-select"
                  value={form.categoria}
                  onChange={handleChange}
                >
                  <option value="">Sin categoría</option>
                  {Array.isArray(categorias) && categorias.map((categoria) => (
                    <option key={categoria._id} value={categoria._id}>
                      {categoria.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-success">
                {editId ? "Actualizar Producto" : "Crear Producto"}
              </button>
            </form>
          </div>
        )}

        <div className="productos-list">
          <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-text-primary)' }}>
            Lista de Productos ({productos.length})
          </h3>

          {productos.length === 0 ? (
            <div className="loading">
              <p>No hay productos registrados</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Marca</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Categoría</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((producto) => (
                    <tr key={producto._id}>
                      <td>
                        <div>
                          <strong>{producto.nombre}</strong>
                          {producto.descripcion && (
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                              {producto.descripcion.length > 50
                                ? producto.descripcion.substring(0, 50) + "..."
                                : producto.descripcion}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>{producto.marca || "-"}</td>
                      <td>S/ {producto.precio ? producto.precio.toFixed(2) : '0.00'}</td>
                      <td>
                        <span className={producto.stock > 10 ? "stock-high" : producto.stock > 0 ? "stock-medium" : "stock-low"}>
                          {producto.stock}
                        </span>
                      </td>
                      <td>{producto.categoria?.nombre || "Sin categoría"}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleEdit(producto)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(producto._id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Productos;