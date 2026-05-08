exports.validarCategoria = (data, esActualizacion = false) => {
  const errores = [];

  if (!esActualizacion) {
    if (!data.nombre || data.nombre.trim() === "") {
      errores.push("El nombre es obligatorio");
    }
  }

  return errores;
};