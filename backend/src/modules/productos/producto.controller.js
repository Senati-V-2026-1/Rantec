const Producto = require("./producto.model");

// GET productos
exports.getProductos = async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST producto
exports.createProducto = async (req, res) => {
  try {
    const nuevo = new Producto(req.body);
    const producto = await nuevo.save();
    res.status(201).json(producto);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}; 