const Categoria = require("./categoria.model");

exports.obtenerTodas = async () => {
  return await Categoria.find();
};

exports.obtenerPorId = async (id) => {
  return await Categoria.findById(id);
};

exports.crear = async (data) => {
  const nueva = new Categoria(data);
  return await nueva.save();
};

exports.actualizar = async (id, data) => {
  return await Categoria.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

exports.eliminar = async (id) => {
  return await Categoria.findByIdAndDelete(id);
};