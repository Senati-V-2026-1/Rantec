const express = require("express");
const router = express.Router();
const dashboardController = require("./dashboard.controller");
const { verificarToken } = require("../../middlewares/auth.middleware");

// Todas las rutas del dashboard requieren autenticación
router.use(verificarToken);

// GET /dashboard/resumen - Estadísticas generales
router.get("/resumen", dashboardController.obtenerResumen);

// GET /dashboard/ventas-recientes - Últimas 5 ventas
router.get("/ventas-recientes", dashboardController.obtenerVentasRecientes);

module.exports = router;