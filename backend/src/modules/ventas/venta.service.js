const Venta = require("./venta.model");
const Producto = require("../productos/producto.model");


exports.obtenerTodas = async () => {
  return await Venta.find().populate("producto");
};


exports.obtenerPorId = async (id) => {
  return await Venta.findById(id).populate("producto");
};


exports.crear = async (data) => {
  // Validar que el producto existe
  const producto = await Producto.findById(data.producto);
  if (!producto) {
    throw new Error("Producto no encontrado");
  }

  // Validar que hay suficiente stock
  if (producto.stock < data.cantidad) {
    throw new Error(`Stock insuficiente. Disponible: ${producto.stock}`);
  }

  // Calcular total con descuento
  const subtotal = data.cantidad * data.precio;
  const descuentoMonto = subtotal * (data.descuento / 100);
  data.total = subtotal - descuentoMonto;

  // Crear la venta
  const nueva = new Venta(data);
  const ventaGuardada = await nueva.save();

  // Reducir stock del producto
  await Producto.findByIdAndUpdate(
    data.producto,
    { $inc: { stock: -data.cantidad } },
    { new: true }
  );

  return ventaGuardada;
};


exports.actualizar = async (id, data) => {
  if (data.cantidad && data.precio) {
    const subtotal = data.cantidad * data.precio;
    const descuentoMonto = subtotal * ((data.descuento || 0) / 100);
    data.total = subtotal - descuentoMonto;
  }

  return await Venta.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
      runValidators: true,
    }
  );
};


exports.eliminar = async (id) => {
  // Obtener la venta antes de eliminarla para restaurar stock
  const venta = await Venta.findById(id);
  
  if (venta) {
    // Restaurar stock del producto
    await Producto.findByIdAndUpdate(
      venta.producto,
      { $inc: { stock: venta.cantidad } },
      { new: true }
    );
  }

  return await Venta.findByIdAndDelete(id);
};