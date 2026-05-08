const express = require("express");

const router = express.Router();

const controller = require("./venta.controller");

const {
  verificarToken,
  soloAdmin,
} = require("../../middlewares/auth.middleware");


router.get("/", verificarToken, controller.getVentas);


router.get("/:id", verificarToken, controller.getVentaById);


router.post("/", verificarToken, controller.createVenta);


router.put("/:id", verificarToken, controller.updateVenta);


router.delete(
  "/:id",
  verificarToken,
  soloAdmin,
  controller.deleteVenta
);


module.exports = router;