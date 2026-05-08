exports.validarVenta = (
  data,
  esActualizacion = false
) => {
  const errores = [];

  if (
    !esActualizacion ||
    data.producto !== undefined
  ) {
    if (!data.producto) {
      errores.push(
        "El producto es obligatorio"
      );
    }
  }

  if (
    !esActualizacion ||
    data.cantidad !== undefined
  ) {
    if (
      !data.cantidad ||
      data.cantidad <= 0
    ) {
      errores.push(
        "La cantidad debe ser mayor a 0"
      );
    }
  }

  if (
    !esActualizacion ||
    data.precio !== undefined
  ) {
    if (
      !data.precio ||
      data.precio <= 0
    ) {
      errores.push(
        "El precio debe ser mayor a 0"
      );
    }
  }

  if (
    !esActualizacion ||
    data.metodoPago !== undefined
  ) {
    const metodosValidos = [
      "Efectivo",
      "Yape",
      "Tarjeta",
    ];

    if (
      data.metodoPago &&
      !metodosValidos.includes(data.metodoPago)
    ) {
      errores.push(
        "Método de pago inválido"
      );
    }
  }

  if (
    !esActualizacion ||
    data.estado !== undefined
  ) {
    const estadosValidos = [
      "Pendiente",
      "Completada",
      "Cancelada",
    ];

    if (
      data.estado &&
      !estadosValidos.includes(data.estado)
    ) {
      errores.push("Estado inválido");
    }
  }

  return errores;
};