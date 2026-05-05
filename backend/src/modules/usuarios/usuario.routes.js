const express = require("express");
const router = express.Router();
const controller = require("./usuario.controller");

router.get("/", controller.getUsuarios);
router.get("/:id", controller.getUsuarioById);
router.post("/registro", controller.registrar);
router.post("/login", controller.login);
router.put("/:id", controller.updateUsuario);
router.delete("/:id", controller.deleteUsuario);

module.exports = router;