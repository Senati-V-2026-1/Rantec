const express = require("express");
const router = express.Router();

const productosRoutes = require("../modules/productos/producto.routes");
const usuariosRoutes = require("../modules/usuarios/usuario.routes");

router.use("/productos", productosRoutes);
router.use("/usuarios", usuariosRoutes);

module.exports = router;