import { useEffect, useState } from "react";

import {
  getVentas,
  createVenta,
} from "../../services/ventas.service";

import {
  getProductos,
} from "../../services/productos.service";

function Ventas() {

  const [ventas, setVentas] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [productos, setProductos] = useState([]);

  const [formData, setFormData] = useState({
    producto: "",
    cantidad: "",
    precio: "",
    descuento: 0,
    metodoPago: "Efectivo",
    estado: "Completada",
    vendedor: "",
  });

  const [productoSeleccionadoInfo, setProductoSeleccionadoInfo] = useState(null);
  const [errores, setErrores] = useState({});



  const cargarVentas = async () => {

    try {

      const data = await getVentas();
      
      if (Array.isArray(data)) {
        setVentas(data);
      } else {
        console.error("Los datos de ventas no son un array:", data);
        setVentas([]);
      }

    } catch (error) {

      console.error("Error cargando ventas:", error);
      setVentas([]);

    }

  };



  const cargarProductos = async () => {

    try {

      const data = await getProductos();

      if (Array.isArray(data)) {
        setProductos(data);
      } else {
        console.error("Los datos de productos no son un array:", data);
        setProductos([]);
      }

    } catch (error) {

      console.error("Error cargando productos:", error);
      setProductos([]);

    }

  };



  useEffect(() => {

    cargarVentas();

    cargarProductos();

  }, []);




  const handleChange = (e) => {

    const { name, value } = e.target;
    
    setErrores({});

    if (name === "producto") {

      const productoSeleccionado = productos.find(
        (p) => p._id === value
      );

      setProductoSeleccionadoInfo(productoSeleccionado || null);

      setFormData({
        ...formData,
        producto: value,
        precio: productoSeleccionado
          ? productoSeleccionado.precio
          : "",
        cantidad: "",
        descuento: 0,
      });

      return;
    }

    if (name === "cantidad" || name === "descuento") {
      setFormData({
        ...formData,
        [name]: value === "" ? "" : Number(value),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }

  };


  // Calcular total con descuento
  const calcularTotal = () => {
    const subtotal = formData.cantidad * formData.precio;
    const descuentoMonto = subtotal * (formData.descuento / 100);
    return subtotal - descuentoMonto;
  };


  // Validar formulario
  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!formData.producto) {
      nuevosErrores.producto = "Debe seleccionar un producto";
    }

    if (!formData.cantidad || formData.cantidad <= 0) {
      nuevosErrores.cantidad = "Cantidad debe ser mayor a 0";
    }

    if (productoSeleccionadoInfo && formData.cantidad > productoSeleccionadoInfo.stock) {
      nuevosErrores.cantidad = `Stock disponible: ${productoSeleccionadoInfo.stock}`;
    }

    if (formData.descuento < 0 || formData.descuento > 100) {
      nuevosErrores.descuento = "Descuento debe estar entre 0 y 100%";
    }

    if (!formData.vendedor.trim()) {
      nuevosErrores.vendedor = "Vendedor es requerido";
    }

    return nuevosErrores;
  };



  const handleSubmit = async (e) => {

    e.preventDefault();

    const validacion = validarFormulario();

    if (Object.keys(validacion).length > 0) {
      setErrores(validacion);
      return;
    }

    try {

      const totalCalculado = calcularTotal();

      await createVenta({
        ...formData,
        cantidad: Number(formData.cantidad),
        precio: Number(formData.precio),
        total: totalCalculado,
        descuento: Number(formData.descuento),
      });

      alert("✅ Venta registrada correctamente");

      setFormData({
        producto: "",
        cantidad: "",
        precio: "",
        descuento: 0,
        metodoPago: "Efectivo",
        estado: "Completada",
        vendedor: "",
      });
      setShowForm(false);

      setProductoSeleccionadoInfo(null);
      setErrores({});
      cargarVentas();

    } catch (error) {

      console.error(error);

      alert("❌ Error al registrar venta: " + error.message);

    }

  };



  const handleNewVenta = () => {
    setErrores({});
    setFormData({
      producto: "",
      cantidad: "",
      precio: "",
      descuento: 0,
      metodoPago: "Efectivo",
      estado: "Completada",
      vendedor: "",
    });
    setProductoSeleccionadoInfo(null);
    setShowForm((prev) => !prev);
  };

  return (

    <div className="app-shell">
      <div className="panel">
        <div className="panel-header">
          <div className="panel-header-spacer" />
          <div className="panel-title-wrap">
            <h2 className="text-white">Gestión de Ventas</h2>
            <p className="text-muted mb-0">
              Registra y revisa el historial de ventas de forma ordenada.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={handleNewVenta}
          >
            {showForm ? "Cancelar" : "Nueva venta"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit}>

            <h4>Registrar Nueva Venta</h4>

        {/* PRODUCTOS */}
        <div>
          <label>Producto *</label>
          <select
            name="producto"
            value={formData.producto}
            onChange={handleChange}
          >

            <option value="">
              Seleccione un producto
            </option>

            {Array.isArray(productos) && productos.map((producto) => (

              <option
                key={producto._id}
                value={producto._id}
              >
                {producto.nombre} (Stock: {producto.stock})
              </option>

            ))}

          </select>
          {errores.producto && <small>{errores.producto}</small>}
        </div>

        <br />

        {/* MOSTRAR INFO DEL PRODUCTO */}
        {productoSeleccionadoInfo && (
          <div>
            <p>Producto: {productoSeleccionadoInfo.nombre}</p>
            <p>Precio: S/ {productoSeleccionadoInfo.precio}</p>
            <p>Stock disponible: {productoSeleccionadoInfo.stock} unidades</p>
          </div>
        )}

        <br />

        {/* CANTIDAD */}
        <div>
          <label>Cantidad *</label>
          <input
            type="number"
            name="cantidad"
            placeholder="Cantidad"
            value={formData.cantidad}
            onChange={handleChange}
            min="1"
          />
          {errores.cantidad && <small>{errores.cantidad}</small>}
        </div>

        <br />

        {/* DESCUENTO */}
        <div>
          <label>Descuento (%)</label>
          <input
            type="number"
            name="descuento"
            placeholder="Descuento en %"
            value={formData.descuento}
            onChange={handleChange}
            min="0"
            max="100"
          />
          {errores.descuento && <small>{errores.descuento}</small>}
        </div>

        <br />

        {/* TOTAL EN TIEMPO REAL */}
        {formData.cantidad && formData.precio && (
          <div>
            <p>Subtotal: S/ {(formData.cantidad * formData.precio).toFixed(2)}</p>
            {formData.descuento > 0 && (
              <p>Descuento ({formData.descuento}%): S/ {(formData.cantidad * formData.precio * (formData.descuento / 100)).toFixed(2)}</p>
            )}
            <p>TOTAL: S/ {calcularTotal().toFixed(2)}</p>
          </div>
        )}

        <br />

        {/* VENDEDOR */}
        <div>
          <label>Vendedor *</label>
          <input
            type="text"
            name="vendedor"
            placeholder="Nombre del vendedor"
            value={formData.vendedor}
            onChange={handleChange}
          />
          {errores.vendedor && <small>{errores.vendedor}</small>}
        </div>

        <br />

        {/* METODO PAGO */}
        <div>
          <label>Método de Pago</label>
          <select
            name="metodoPago"
            value={formData.metodoPago}
            onChange={handleChange}
          >
            <option>Efectivo</option>
            <option>Yape</option>
            <option>Tarjeta</option>
          </select>
        </div>

        <br />

        <button type="submit">
          Registrar Venta
        </button>

      </form>
        )}

      <hr />

      {/* TABLA */}
      <h3>Historial de Ventas</h3>
      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Descuento</th>
            <th>Total</th>
            <th>Método Pago</th>
            <th>Vendedor</th>
          </tr>

        </thead>

        <tbody>

          {ventas.map((venta) => (

            <tr key={venta._id}>

              <td>
                {venta.producto?.nombre || "Sin producto"}
              </td>

              <td>{venta.cantidad}</td>

              <td>S/ {venta.precio ? venta.precio.toFixed(2) : '0.00'}</td>

              <td>{venta.descuento || 0}%</td>

              <td>S/ {venta.total ? venta.total.toFixed(2) : '0.00'}</td>

              <td>{venta.metodoPago}</td>

              <td>{venta.vendedor}</td>

            </tr>

          ))}

        </tbody>

      </table>

      {ventas.length === 0 && (
        <p>No hay ventas registradas</p>
      )}

    </div>
  </div>

  );

}

export default Ventas;