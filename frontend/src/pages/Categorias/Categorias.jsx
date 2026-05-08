import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  getCategorias,
  createCategoria,
  updateCategoria,
  deleteCategoria,
} from "../../services/categorias.service.js";
import AlertMessage from "../../components/common/AlertMessage.jsx";
import ConfirmModal from "../../components/common/ConfirmModal.jsx";

const initialForm = {
  nombre: "",
  descripcion: "",
  activo: true,
};

function Categorias() {
  const { usuario } = useAuth();
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("todos");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedToDelete, setSelectedToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const cargarCategorias = async (opts = {}) => {
    setLoading(true);
    setError("");
    try {
      const res = await getCategorias({ busqueda: opts.busqueda ?? search, estado: opts.estado ?? filter });
      setCategorias(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.errores?.join(" ") || err.response?.data?.error || "Error al cargar categorías."
      );
      setCategorias([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => cargarCategorias(), 200);
    return () => clearTimeout(timer);
  }, [search, filter]);

  const validarFormulario = () => {
    const nuevosErrores = {};
    const nombre = form.nombre.trim();
    const descripcion = form.descripcion.trim();

    if (!nombre) {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    } else if (nombre.length < 3) {
      nuevosErrores.nombre = "El nombre debe tener al menos 3 caracteres.";
    }

    if (descripcion.length > 250) {
      nuevosErrores.descripcion = "La descripción no puede superar los 250 caracteres.";
    }

    setErrors(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditId(null);
    setErrors({});
  };

  const parseError = (err) =>
    err.response?.data?.errores?.join(" ") || err.response?.data?.error || err.message;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validarFormulario()) return;

    try {
      if (editId) {
        await updateCategoria(editId, form);
        setSuccess("Categoría actualizada correctamente.");
      } else {
        await createCategoria(form);
        setSuccess("Categoría creada correctamente.");
      }
      resetForm();
      setShowForm(false);
      cargarCategorias({ busqueda: search, estado: filter });
    } catch (err) {
      setError(parseError(err));
    }
  };

  const handleEdit = (categoria) => {
    setForm({
      nombre: categoria.nombre || "",
      descripcion: categoria.descripcion || "",
      activo: !!categoria.activo,
    });
    setEditId(categoria._id);
    setErrors({});
    setSuccess("");
    setShowForm(true);
  };

  const handleDeleteRequest = (categoria) => {
    setSelectedToDelete(categoria);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    if (!selectedToDelete) return;
    setDeleteLoading(true);
    setError("");
    try {
      await deleteCategoria(selectedToDelete._id);
      setSuccess("Categoría eliminada correctamente.");
      cargarCategorias({ busqueda: search, estado: filter });
      setShowConfirm(false);
    } catch (err) {
      setError(parseError(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="panel">
        <div className="panel-header">
          <div className="panel-header-spacer" />
          <div className="panel-title-wrap">
            <h2 className="text-white">Módulo de Categorías</h2>
            <p className="text-muted mb-0">
              Administra categorías con búsqueda, filtros y gestión segura.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => {
              resetForm();
              setSuccess("");
              setShowForm((prev) => !prev);
            }}
          >
            {showForm ? "Cancelar" : "Nueva categoría"}
          </button>
        </div>

        {error && <AlertMessage variant="danger" message={error} />}
        {success && <AlertMessage variant="success" message={success} />}

        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <div className="input-group input-group-lg">
              <span className="input-group-text bg-dark text-white border-secondary">Buscar</span>
              <input
                type="text"
                className="form-control form-control-dark"
                placeholder="Buscar categorías por nombre..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-3">
            <select
              className="form-select form-control-dark"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="todos">Todas</option>
              <option value="activo">Activas</option>
              <option value="inactivo">Inactivas</option>
            </select>
          </div>
        </div>

        <div className="row gy-4">
          {showForm && (
            <div className="col-lg-5">
              <div className="card card-dark p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="text-white mb-1">{editId ? "Editar categoría" : "Nueva categoría"}</h5>
                    <p className="text-muted small mb-0">
                      Llena los datos y guarda para administrar el catálogo de categorías.
                    </p>
                  </div>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3 text-start">
                    <label className="form-label text-white">Nombre *</label>
                    <input
                      type="text"
                      className={`form-control form-control-dark ${errors.nombre ? "is-invalid" : ""}`}
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder="Ej. Herramientas"
                    />
                    {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
                  </div>
                  <div className="mb-3 text-start">
                    <label className="form-label text-white">Descripción</label>
                    <textarea
                      rows="4"
                      className={`form-control form-control-dark ${errors.descripcion ? "is-invalid" : ""}`}
                      value={form.descripcion}
                      onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                      placeholder="Descripción breve de la categoría"
                    />
                    {errors.descripcion && <div className="invalid-feedback">{errors.descripcion}</div>}
                  </div>
                  <div className="mb-4 form-check form-switch text-start">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={form.activo}
                      onChange={(e) => setForm({ ...form, activo: e.target.checked })}
                      id="categoriaActivo"
                    />
                    <label className="form-check-label text-white" htmlFor="categoriaActivo">
                      Activa
                    </label>
                  </div>
                  <div className="d-flex gap-2 flex-wrap">
                    <button type="submit" className="btn btn-success btn-lg">
                      {editId ? "Actualizar categoría" : "Guardar categoría"}
                    </button>
                    <button type="button" className="btn btn-outline-secondary btn-lg" onClick={resetForm}>
                      Limpiar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className={showForm ? "col-lg-7" : "col-lg-12"}>
            <div className="card card-dark p-3 table-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 className="text-white mb-0">Lista de Categorías</h5>
                  <small className="text-muted">{categorias.length} categoría(s) encontradas</small>
                </div>
              </div>
              {loading ? (
                <div className="text-center py-5 text-white">Cargando categorías...</div>
              ) : categorias.length === 0 ? (
                <div className="text-center py-5 text-white-50">No hay categorías que mostrar.</div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-dark table-borderless align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Estado</th>
                        <th>Creado</th>
                        <th className="text-end" style={{ width: "170px" }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {categorias.map((categoria) => (
                        <tr key={categoria._id}>
                          <td>{categoria.nombre}</td>
                          <td>
                            <span className={categoria.activo ? "badge bg-success" : "badge bg-secondary"}>
                              {categoria.activo ? "Activa" : "Inactiva"}
                            </span>
                          </td>
                          <td>{new Date(categoria.createdAt).toLocaleDateString()}</td>
                          <td className="text-end">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-info me-2"
                              onClick={() => handleEdit(categoria)}
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteRequest(categoria)}
                              disabled={usuario?.rol !== "admin"}
                            >
                              Eliminar
                            </button>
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
      </div>

      <ConfirmModal
        show={showConfirm}
        title="Confirmar eliminación"
        message={`¿Deseas eliminar la categoría '${selectedToDelete?.nombre}'? Esta acción no se puede deshacer.`}
        onCancel={() => setShowConfirm(false)}
        onConfirm={confirmDelete}
        loading={deleteLoading}
      />
    </div>
  );
}

export default Categorias;
