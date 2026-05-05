const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ["admin", "vendedor"], default: "vendedor" },
  telefono: { type: String, trim: true },
  activo: { type: Boolean, default: true },
}, {
  timestamps: true
});

module.exports = mongoose.model("Usuario", usuarioSchema);