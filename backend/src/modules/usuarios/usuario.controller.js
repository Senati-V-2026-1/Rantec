const service = require("./usuario.service");
const { validarUsuario } = require("./usuario.validation");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.getUsuarios = async (req, res) => {
  try {
    const usuarios = await service.obtenerTodos();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUsuarioById = async (req, res) => {
  try {
    const usuario = await service.obtenerPorId(req.params.id);
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.registrar = async (req, res) => {
  try {
    const errores = validarUsuario(req.body);
    if (errores.length > 0) return res.status(400).json({ errores });
    const existe = await service.obtenerPorEmail(req.body.email);
    if (existe) return res.status(400).json({ error: "El email ya está registrado" });
    const usuario = await service.crear(req.body);
    res.status(201).json({ message: "Usuario registrado correctamente", usuario });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email y password son obligatorios" });
    const usuario = await service.obtenerPorEmail(email);
    if (!usuario) return res.status(400).json({ error: "Credenciales incorrectas" });
    if (!usuario.activo) return res.status(400).json({ error: "Usuario desactivado" });
    const passwordValido = await bcrypt.compare(password, usuario.password);
    if (!passwordValido) return res.status(400).json({ error: "Credenciales incorrectas" });
    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol },
      process.env.JWT_SECRET || "rantec_secret",
      { expiresIn: "8h" }
    );
    res.json({ token, usuario: { _id: usuario._id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateUsuario = async (req, res) => {
  try {
    const errores = validarUsuario(req.body, true);
    if (errores.length > 0) return res.status(400).json({ errores });
    const usuario = await service.actualizar(req.params.id, req.body);
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(usuario);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteUsuario = async (req, res) => {
  try {
    const usuario = await service.eliminar(req.params.id);
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};