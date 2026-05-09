import api from "./api";

export const getDashboardResumen = async () => {
  const response = await api.get("/dashboard/resumen");
  return response.data;
};

export const getVentasRecientes = async () => {
  const response = await api.get("/dashboard/ventas-recientes");
  return response.data;
};