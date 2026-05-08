const mongoose = require("mongoose");

const ventaSchema = new mongoose.Schema(
  {
    producto: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Producto",
      required: true,
    },

    cantidad: {
      type: Number,
      required: true,
      min: 1,
    },

    precio: {
      type: Number,
      required: true,
      min: 0,
    },

    descuento: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    metodoPago: {
      type: String,
      enum: ["Efectivo", "Yape", "Tarjeta"],
      default: "Efectivo",
    },

    estado: {
      type: String,
      enum: ["Pendiente", "Completada", "Cancelada"],
      default: "Completada",
    },

    vendedor: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Venta", ventaSchema);