const service = require("./venta.service");
const { validarVenta } = require("./venta.validation");

exports.getVentas = async (req, res) => {
  try {
    const ventas = await service.obtenerTodas();
    res.json(ventas);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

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
    res.status(500).json({
      error: error.message,
    });
  }
};

exports.createVenta = async (req, res) => {
  try {
    const errores = validarVenta(req.body);

    if (errores.length > 0) {
      return res.status(400).json({
        errores,
      });
    }

    const datosVenta = {
      ...req.body,

      total: req.body.cantidad * req.body.precio,
    };

    const venta = await service.crear(datosVenta);

    res.status(201).json({
      message: "Venta registrada correctamente",
      venta,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

exports.updateVenta = async (req, res) => {
  try {
    const errores = validarVenta(req.body, true);

    if (errores.length > 0) {
      return res.status(400).json({
        errores,
      });
    }

    const datosActualizados = {
      ...req.body,
    };

    if (req.body.cantidad && req.body.precio) {
      datosActualizados.total =
        req.body.cantidad * req.body.precio;
    }

    const venta = await service.actualizar(
      req.params.id,
      datosActualizados
    );

    if (!venta) {
      return res.status(404).json({
        error: "Venta no encontrada",
      });
    }

    res.json({
      message: "Venta actualizada correctamente",
      venta,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
};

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
    res.status(500).json({
      error: error.message,
    });
  }
};