const Producto = require("./producto.model");

exports.obtenerTodos = async () => {
  return await Producto.find().populate("categoria");
};

exports.obtenerPorId = async (id) => {
  return await Producto.findById(id).populate("categoria");
};

exports.crear = async (data) => {
  const nuevo = new Producto(data);
  return await nuevo.save();
};

exports.actualizar = async (id, data) => {
  return await Producto.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

exports.eliminar = async (id) => {
  return await Producto.findByIdAndDelete(id);
};