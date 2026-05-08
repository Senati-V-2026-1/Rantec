const Venta = require("../ventas/venta.model");
const Producto = require("../productos/producto.model");

exports.obtenerResumen = async () => {
  try {
    // Estadísticas de ventas
    const totalVentas = await Venta.countDocuments();

    // Ingresos totales
    const resultadoIngresos = await Venta.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$total" }
        }
      }
    ]);
    const ingresosTotales = resultadoIngresos.length > 0 ? resultadoIngresos[0].total : 0;

    // Total de productos
    const totalProductos = await Producto.countDocuments();

    // Productos con stock bajo (menos de 10 unidades)
    const productosConStockBajo = await Producto.countDocuments({
      stock: { $lt: 10 },
      activo: true
    });

    return {
      totalVentas,
      ingresosTotales,
      totalProductos,
      productosConStockBajo
    };
  } catch (error) {
    throw new Error("Error al obtener resumen del dashboard: " + error.message);
  }
};

exports.obtenerVentasRecientes = async () => {
  try {
    const ventasRecientes = await Venta.find()
      .populate("producto", "nombre")
      .sort({ createdAt: -1 })
      .limit(5)
      .select("producto cantidad precio descuento total metodoPago createdAt");

    return ventasRecientes;
  } catch (error) {
    throw new Error("Error al obtener ventas recientes: " + error.message);
  }
};