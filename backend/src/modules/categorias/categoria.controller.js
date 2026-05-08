const service = require("./categoria.service");
const { validarCategoria } = require("./categoria.validation");

// GET todas
exports.getCategorias = async (req, res) => {
  try {
    const categorias = await service.obtenerTodas();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET por ID
exports.getCategoriaById = async (req, res) => {
  try {
    const categoria = await service.obtenerPorId(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        error: "Categoría no encontrada",
      });
    }

    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST
exports.createCategoria = async (req, res) => {
  try {
    const errores = validarCategoria(req.body);

    if (errores.length > 0) {
      return res.status(400).json({ errores });
    }

    const categoria = await service.crear(req.body);

    res.status(201).json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT
exports.updateCategoria = async (req, res) => {
  try {
    const errores = validarCategoria(req.body, true);

    if (errores.length > 0) {
      return res.status(400).json({ errores });
    }

    const categoria = await service.actualizar(
      req.params.id,
      req.body
    );

    if (!categoria) {
      return res.status(404).json({
        error: "Categoría no encontrada",
      });
    }

    res.json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE
exports.deleteCategoria = async (req, res) => {
  try {
    const categoria = await service.eliminar(req.params.id);

    if (!categoria) {
      return res.status(404).json({
        error: "Categoría no encontrada",
      });
    }

    res.json({
      message: "Categoría eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};