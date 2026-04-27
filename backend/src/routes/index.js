const express = require("express");
const router = express.Router();

const productosRoutes = require("../modules/productos/producto.routes");

router.use("/productos", productosRoutes);

module.exports = router;