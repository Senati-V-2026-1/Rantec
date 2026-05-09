const Categoria = require("./categoria.model");
const Producto = require("../productos/producto.model");

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

exports.obtenerTodas = async ({ busqueda, estado } = {}) => {
  const filtro = {};

  if (busqueda) {
    filtro.nombre = {
      $regex: new RegExp(escapeRegex(busqueda.trim()), "i"),
    };
  }

  if (estado === "activo") {
    filtro.activo = true;
  } else if (estado === "inactivo") {
    filtro.activo = false;
  }

  return await Categoria.find(filtro).sort({ createdAt: -1 });
};

exports.obtenerPorId = async (id) => {
  return await Categoria.findById(id);
};

exports.validarNombreUnico = async (nombre, id = null) => {
  const query = { nombre: new RegExp(`^${escapeRegex(nombre.trim())}$`, "i") };
  if (id) query._id = { $ne: id };
  return !(await Categoria.exists(query));
};

exports.crear = async (data) => {
  data.nombre = data.nombre?.toString().trim();
  if (!(await exports.validarNombreUnico(data.nombre))) {
    const error = new Error("Ya existe una categoría con ese nombre.");
    error.status = 409;
    throw error;
  }

  const nueva = new Categoria(data);
  return await nueva.save();
};

exports.actualizar = async (id, data) => {
  if (data.nombre) {
    data.nombre = data.nombre.toString().trim();
    if (!(await exports.validarNombreUnico(data.nombre, id))) {
      const error = new Error("Ya existe una categoría con ese nombre.");
      error.status = 409;
      throw error;
    }
  }

  return await Categoria.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

exports.eliminar = async (id) => {
  const tieneProductos = await Producto.exists({ categoria: id });

  if (tieneProductos) {
    const error = new Error("No se puede eliminar una categoría que tiene productos asociados.");
    error.status = 400;
    throw error;
  }

  return await Categoria.findByIdAndDelete(id);
};