const service = require("./venta.service");
const { validarVenta } = require("./venta.validation");

// GET todas
exports.getVentas = async (req, res) => {
  try {
    const ventas = await service.obtenerTodas();
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET por ID
exports.getVentaById = async (req, res) => {
  try {
    const venta = await service.obtenerPorId(req.params.id);

    if (!venta) {
      return res.status(404).json({
        error: "Venta no encontrada",
      });
    }

    res.json(venta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST
exports.createVenta = async (req, res) => {
  try {
    const errores = validarVenta(req.body);

    if (errores.length > 0) {
      return res.status(400).json({ errores });
    }

    const venta = await service.crear(req.body);

    res.status(201).json(venta);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT
exports.updateVenta = async (req, res) => {
  try {
    const errores = validarVenta(req.body, true);

    if (errores.length > 0) {
      return res.status(400).json({ errores });
    }

    const venta = await service.actualizar(
      req.params.id,
      req.body
    );

    if (!venta) {
      return res.status(404).json({
        error: "Venta no encontrada",
      });
    }

    res.json(venta);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE
exports.deleteVenta = async (req, res) => {
  try {
    const venta = await service.eliminar(req.params.id);

    if (!venta) {
      return res.status(404).json({
        error: "Venta no encontrada",
      });
    }

    res.json({
      message: "Venta eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};