const Usuario = require("./usuario.model");
const bcrypt = require("bcryptjs");

exports.obtenerTodos = async () => {
  return await Usuario.find().select("-password");
};

exports.obtenerPorId = async (id) => {
  return await Usuario.findById(id).select("-password");
};

exports.obtenerPorEmail = async (email) => {
  return await Usuario.findOne({ email });
};

exports.crear = async (data) => {
  const salt = await bcrypt.genSalt(10);
  data.password = await bcrypt.hash(data.password, salt);
  const nuevo = new Usuario(data);
  return await nuevo.save();
};

exports.actualizar = async (id, data) => {
  if (data.password) {
    const salt = await bcrypt.genSalt(10);
    data.password = await bcrypt.hash(data.password, salt);
  }
  return await Usuario.findByIdAndUpdate(id, data, { new: true, runValidators: true }).select("-password");
};

exports.eliminar = async (id) => {
  return await Usuario.findByIdAndDelete(id);
};