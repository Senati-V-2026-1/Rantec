exports.validarVenta = (data, esActualizacion = false) => {
  const errores = [];

  if (!esActualizacion) {
    if (!data.producto || data.producto.trim() === "") {
      errores.push("El producto es obligatorio");
    }

    if (!data.cantidad || data.cantidad <= 0) {
      errores.push("La cantidad debe ser mayor a 0");
    }

    if (!data.total || data.total <= 0) {
      errores.push("El total debe ser mayor a 0");
    }
  }

  return errores;
};