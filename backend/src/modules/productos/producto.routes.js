const express = require("express");
const router = express.Router();
const controller = require("./producto.controller");
const { verificarToken, soloAdmin } = require("../../middlewares/auth.middleware");

router.get("/", controller.getProductos);
router.get("/:id", controller.getProductoById);
router.post("/", verificarToken, controller.createProducto);
router.put("/:id", verificarToken, controller.updateProducto);
router.delete("/:id", verificarToken, soloAdmin, controller.deleteProducto);

module.exports = router;