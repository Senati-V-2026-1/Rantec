const express = require("express");
const router = express.Router();

const productosRoutes = require("../modules/productos/producto.routes");
const usuariosRoutes = require("../modules/usuarios/usuario.routes");
const categoriasRoutes = require("../modules/categorias/categoria.routes");
const ventasRoutes = require("../modules/ventas/venta.routes");
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");

router.use("/productos", productosRoutes);
router.use("/usuarios", usuariosRoutes);
router.use("/categorias", categoriasRoutes);
router.use("/ventas", ventasRoutes);
router.use("/dashboard", dashboardRoutes);


module.exports = router;