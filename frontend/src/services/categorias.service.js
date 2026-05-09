import api from "./api";

export const getCategorias = async ({ busqueda = "", estado = "todos" } = {}) => {
  const params = {};
  if (busqueda) params.busqueda = busqueda;
  if (estado && estado !== "todos") params.estado = estado;
  const response = await api.get("/categorias", { params });
  return response.data;
};

export const getCategoriaById = async (id) => {
  const response = await api.get(`/categorias/${id}`);
  return response.data;
};

export const createCategoria = async (data) => {
  const response = await api.post("/categorias", data);
  return response.data;
};

export const updateCategoria = async (id, data) => {
  const response = await api.put(`/categorias/${id}`, data);
  return response.data;
};

export const deleteCategoria = async (id) => {
  const response = await api.delete(`/categorias/${id}`);
  return response.data;
};