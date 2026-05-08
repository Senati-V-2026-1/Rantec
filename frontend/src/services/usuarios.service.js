import api from "./api";

export const login = (data) => api.post("/usuarios/login", data);
export const registro = (data) => api.post("/usuarios/registro", data);
export const getUsuarios = () => api.get("/usuarios");
export const getUsuarioById = (id) => api.get(`/usuarios/${id}`);
export const updateUsuario = (id, data) => api.put(`/usuarios/${id}`, data);
export const deleteUsuario = (id) => api.delete(`/usuarios/${id}`);