const service = require("./producto.service");
const { validarProducto } = require("./producto.validation");

// GET todos los productos
exports.getProductos = async (req, res) => {
  try {
    const productos = await service.obtenerTodos();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET producto por ID
exports.getProductoById = async (req, res) => {
  try {
    const producto = await service.obtenerPorId(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST crear producto
exports.createProducto = async (req, res) => {
  try {
    const errores = validarProducto(req.body);
    if (errores.length > 0) return res.status(400).json({ errores });
    const producto = await service.crear(req.body);
    res.status(201).json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT actualizar producto
exports.updateProducto = async (req, res) => {
  try {
    const errores = validarProducto(req.body, true);
    if (errores.length > 0) return res.status(400).json({ errores });
    const producto = await service.actualizar(req.params.id, req.body);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE eliminar producto
exports.deleteProducto = async (req, res) => {
  try {
    const producto = await service.eliminar(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};