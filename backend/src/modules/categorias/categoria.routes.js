const express = require("express");

const router = express.Router();

const controller = require("./categoria.controller");

const {
  verificarToken,
  soloAdmin,
} = require("../../middlewares/auth.middleware");

router.get("/", controller.getCategorias);

router.get("/:id", controller.getCategoriaById);

router.post("/", verificarToken, soloAdmin, controller.createCategoria);

router.put("/:id", verificarToken, soloAdmin, controller.updateCategoria);

router.delete(
  "/:id",
  verificarToken,
  soloAdmin,
  controller.deleteCategoria
);

module.exports = router;