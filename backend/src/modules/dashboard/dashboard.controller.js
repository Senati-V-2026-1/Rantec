const dashboardService = require("./dashboard.service");

exports.obtenerResumen = async (req, res) => {
  try {
    const resumen = await dashboardService.obtenerResumen();

    res.status(200).json({
      success: true,
      data: resumen
    });
  } catch (error) {
    console.error("Error en obtenerResumen:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.obtenerVentasRecientes = async (req, res) => {
  try {
    const ventasRecientes = await dashboardService.obtenerVentasRecientes();

    res.status(200).json({
      success: true,
      data: ventasRecientes
    });
  } catch (error) {
    console.error("Error en obtenerVentasRecientes:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};