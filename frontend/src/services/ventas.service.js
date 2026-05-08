import api from "./api";


export const getVentas = async () => {
  const response = await api.get("/ventas");
  return response.data;
};


export const getVentaById = async (id) => {
  const response = await api.get(`/ventas/${id}`);
  return response.data;
};


export const createVenta = async (data) => {
  const response = await api.post("/ventas", data);
  return response.data;
};


export const updateVenta = async (id, data) => {
  const response = await api.put(
    `/ventas/${id}`,
    data
  );

  return response.data;
};


export const deleteVenta = async (id) => {
  const response = await api.delete(
    `/ventas/${id}`
  );

  return response.data;
};