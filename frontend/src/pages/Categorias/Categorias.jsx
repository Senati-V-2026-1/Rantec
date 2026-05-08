import { useState, useEffect } from "react";
import { getCategorias, createCategoria, updateCategoria, deleteCategoria } from "../../services/categorias.service.js";
import { useAuth } from "../../context/AuthContext";
import AlertMessage from "../../components/common/AlertMessage";
import ConfirmModal from "../../components/common/ConfirmModal";

const initialForm = { nombre: "", descripcion: "", estado: "activo" };

function Categorias() {
  const { usuario } = useAuth();
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [estadoFiltro, setEstadoFiltro] = useState("todos");
  const [alert, setAlert] = useState({ show: false, type: "", message: "" });
  const [confirmModal, setConfirmModal] = useState({ show: false, title: "", message: "", onConfirm: null });

  const cargarCategorias = async () => {
    try {
      const params = {};
      if (busqueda.trim()) params.busqueda = busqueda.trim();
      if (estadoFiltro !== "todos") params.estado = estadoFiltro;

      const res = await getCategorias(params);
      if (Array.isArray(res)) {
        setCategorias(res);
      } else {
        console.error("Los datos de categorías no son un array:", res);
        setCategorias([]);
      }
    } catch (err) {
      setError("Error al cargar categorías");
      setAlert({ show: true, type: "error", message: "Error al cargar categorías" });
      setCategorias([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCategorias();
  }, [busqueda, estadoFiltro]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const validarFormulario = () => {
    if (!form.nombre.trim()) {
      setAlert({ show: true, type: "error", message: "El nombre de la categoría es obligatorio" });
      return false;
    }

    // Verificar si ya existe una categoría con el mismo nombre
    const existe = categorias.some(cat =>
      cat.nombre.toLowerCase() === form.nombre.toLowerCase().trim() &&
      cat._id !== editId
    );

    if (existe) {
      setAlert({ show: true, type: "error", message: "Ya existe una categoría con este nombre" });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    try {
      if (editId) {
        await updateCategoria(editId, form);
        setAlert({ show: true, type: "success", message: "Categoría actualizada correctamente" });
      } else {
        await createCategoria(form);
        setAlert({ show: true, type: "success", message: "Categoría creada correctamente" });
      }

      setForm(initialForm);
      setEditId(null);
      setShowForm(false);
      cargarCategorias();
    } catch (error) {
      console.error("Error:", error);
      setAlert({ show: true, type: "error", message: "Error al guardar categoría: " + error.message });
    }
  };

  const handleEdit = (categoria) => {
    setForm({
      nombre: categoria.nombre,
      descripcion: categoria.descripcion || "",
      estado: categoria.estado,
    });
    setEditId(categoria._id);
    setShowForm(true);
    setAlert({ show: false, type: "", message: "" });
  };

  const handleDelete = async (id) => {
    try {
      // Verificar si la categoría tiene productos asociados
      const categoria = categorias.find(c => c._id === id);
      if (categoria && categoria.productosCount > 0) {
        setConfirmModal({
          show: true,
          title: "Categoría con productos",
          message: `Esta categoría tiene ${categoria.productosCount} producto(s) asociado(s). ¿Estás seguro de eliminarla? Los productos quedarán sin categoría.`,
          onConfirm: () => confirmarDelete(id)
        });
        return;
      }

      // Si no tiene productos, confirmar normalmente
      setConfirmModal({
        show: true,
        title: "Eliminar categoría",
        message: "¿Estás seguro de eliminar esta categoría?",
        onConfirm: () => confirmarDelete(id)
      });
    } catch (error) {
      console.error("Error:", error);
      setAlert({ show: true, type: "error", message: "Error al verificar categoría" });
    }
  };

  const confirmarDelete = async (id) => {
    try {
      await deleteCategoria(id);
      setAlert({ show: true, type: "success", message: "Categoría eliminada correctamente" });
      cargarCategorias();
    } catch (error) {
      console.error("Error:", error);
      setAlert({ show: true, type: "error", message: "Error al eliminar categoría: " + error.message });
    } finally {
      setConfirmModal({ show: false, title: "", message: "", onConfirm: null });
    }
  };

  const handleNewCategoria = () => {
    setForm(initialForm);
    setEditId(null);
    setShowForm(!showForm);
    setAlert({ show: false, type: "", message: "" });
  };

  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value);
  };

  const handleEstadoFiltroChange = (e) => {
    setEstadoFiltro(e.target.value);
  };

  if (loading) {
    return <div className="loading">Cargando categorías...</div>;
  }

  return (
    <div className="categorias-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestión de Categorías</h1>
          <p style={{ color: 'var(--color-text-muted)', margin: 0 }}>
            Organiza tus productos por categorías para mejor gestión.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleNewCategoria}
        >
          {showForm ? "Cancelar" : "Nueva categoría"}
        </button>
      </div>

      {alert.show && (
        <AlertMessage
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ show: false, type: "", message: "" })}
        />
      )}

      <div className="categorias-layout">
        {showForm && (
          <div className="categorias-form-card">
            <h3 className="categorias-form-title">
              {editId ? "Editar Categoría" : "Crear Nueva Categoría"}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              <div className="form-group">
                <label className="form-label">Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  className="form-input"
                  placeholder="Nombre de la categoría"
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
                  placeholder="Descripción de la categoría"
                  value={form.descripcion}
                  onChange={handleChange}
                  rows="3"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Estado</label>
                <select
                  name="estado"
                  className="form-select"
                  value={form.estado}
                  onChange={handleChange}
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>

              <button type="submit" className="btn btn-success">
                {editId ? "Actualizar Categoría" : "Crear Categoría"}
              </button>
            </form>
          </div>
        )}

        <div className="categorias-list">
          <div className="categorias-filters">
            <div className="filter-group">
              <input
                type="text"
                className="form-input"
                placeholder="Buscar categorías..."
                value={busqueda}
                onChange={handleBusquedaChange}
              />
            </div>
            <div className="filter-group">
              <select
                className="form-select"
                value={estadoFiltro}
                onChange={handleEstadoFiltroChange}
              >
                <option value="todos">Todos los estados</option>
                <option value="activo">Activos</option>
                <option value="inactivo">Inactivos</option>
              </select>
            </div>
          </div>

          <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-text-primary)' }}>
            Lista de Categorías ({categorias.length})
          </h3>

          {categorias.length === 0 ? (
            <div className="loading">
              <p>No hay categorías registradas</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Estado</th>
                    <th>Productos</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {categorias.map((categoria) => (
                    <tr key={categoria._id}>
                      <td>
                        <div>
                          <strong>{categoria.nombre}</strong>
                          {categoria.descripcion && (
                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                              {categoria.descripcion.length > 50
                                ? categoria.descripcion.substring(0, 50) + "..."
                                : categoria.descripcion}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>{categoria.descripcion || "-"}</td>
                      <td>
                        <span className={`status-badge ${categoria.estado === 'activo' ? 'status-active' : 'status-inactive'}`}>
                          {categoria.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td>{categoria.productosCount || 0}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handleEdit(categoria)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(categoria._id)}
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

      <ConfirmModal
        show={confirmModal.show}
        title={confirmModal.title}
        message={confirmModal.message}
        onConfirm={confirmModal.onConfirm}
        onCancel={() => setConfirmModal({ show: false, title: "", message: "", onConfirm: null })}
      />
    </div>
  );
}

export default Categorias;