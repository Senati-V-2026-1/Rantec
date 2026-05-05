exports.validarProducto = (data, esActualizacion = false) => {
  const errores = [];

  if (!esActualizacion) {
    if (!data.nombre || data.nombre.trim() === "") {
      errores.push("El nombre es obligatorio");
    }
    if (!data.precio || isNaN(data.precio) || data.precio <= 0) {
      errores.push("El precio debe ser un número mayor a 0");
    }
  }

  if (data.precio !== undefined && (isNaN(data.precio) || data.precio <= 0)) {
    errores.push("El precio debe ser un número mayor a 0");
  }

  if (data.stock !== undefined && (isNaN(data.stock) || data.stock < 0)) {
    errores.push("El stock no puede ser negativo");
  }

  return errores;
};