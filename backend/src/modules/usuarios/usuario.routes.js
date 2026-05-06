const express = require("express");
const router = express.Router();
const controller = require("./usuario.controller");
const { verificarToken, soloAdmin } = require("../../middlewares/auth.middleware");

router.get("/", verificarToken, soloAdmin, controller.getUsuarios);
router.get("/:id", verificarToken, controller.getUsuarioById);
router.post("/registro", controller.registrar);
router.post("/login", controller.login);
router.put("/:id", verificarToken, controller.updateUsuario);
router.delete("/:id", verificarToken, soloAdmin, controller.deleteUsuario);

module.exports = router;