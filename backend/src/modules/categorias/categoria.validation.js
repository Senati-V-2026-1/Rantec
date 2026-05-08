exports.validarCategoria = (data, esActualizacion = false) => {
  const errores = [];
  const nombre = data.nombre?.toString().trim() || "";
  const descripcion = data.descripcion?.toString().trim() || "";

  if (!nombre) {
    errores.push("El nombre es obligatorio.");
  } else if (nombre.length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
  }

  if (descripcion.length > 250) {
    errores.push("La descripción no puede superar los 250 caracteres.");
  }

  if (data.activo !== undefined && typeof data.activo !== "boolean") {
    errores.push("El estado activo/inactivo debe ser verdadero o falso.");
  }

  return errores;
};