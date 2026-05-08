const Venta = require("./venta.model");

exports.obtenerTodas = async () => {
  return await Venta.find().populate("producto");
};

exports.obtenerPorId = async (id) => {
  return await Venta.findById(id).populate("producto");
};

exports.crear = async (data) => {
  const nueva = new Venta(data);
  return await nueva.save();
};

exports.actualizar = async (id, data) => {
  return await Venta.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

exports.eliminar = async (id) => {
  return await Venta.findByIdAndDelete(id);
};