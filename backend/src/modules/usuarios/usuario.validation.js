exports.validarUsuario = (data, esActualizacion = false) => {
  const errores = [];

  if (!esActualizacion) {
    if (!data.nombre || data.nombre.trim() === "") {
      errores.push("El nombre es obligatorio");
    }
    if (!data.email || data.email.trim() === "") {
      errores.push("El email es obligatorio");
    }
    if (!data.password || data.password.trim() === "") {
      errores.push("El password es obligatorio");
    }
    if (data.password && data.password.length < 6) {
      errores.push("El password debe tener al menos 6 caracteres");
    }
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errores.push("El email no es válido");
  }

  if (data.rol && !["admin", "vendedor"].includes(data.rol)) {
    errores.push("El rol debe ser admin o vendedor");
  }

  return errores;
};