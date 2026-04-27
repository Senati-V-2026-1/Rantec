# 🛒 Gestor de Ventas de Tecnología

Proyecto Fullstack desarrollado con arquitectura modular (Backend + Frontend) para la gestión de productos, ventas y categorías.

---

# 🚀 Estado del Proyecto

* ✅ Backend funcional
* ✅ MongoDB conectado
* ✅ Endpoint base activo
* ✅ Módulo productos (GET, POST)
* ⏳ Desarrollo en equipo en progreso

---

# ⚙️ Requisitos

* Node.js
* MongoDB (local)
* Git
* VS Code

---

# 🧱 Instalación del Proyecto

## 🔹 Clonar repositorio

```bash
git clone <URL_DEL_REPO>
cd gestor_ventas_tecnologia
```

---

# 🖥️ Backend

## 🔹 Instalación

```bash
cd backend
npm install
```

## 🔹 Ejecutar servidor

```bash
npx nodemon src/server.js
```

## 🔹 Endpoints disponibles

* API base:

```
http://localhost:4000/api
```

* Productos:

```
http://localhost:4000/api/productos
```

---

# 🌐 Frontend

## 🔹 Instalación

```bash
cd frontend
npm install
```

## 🔹 Ejecutar

```bash
npm run dev
```

## 🔹 URL

```
http://localhost:3000
```

---

# 🗄️ Base de Datos (MongoDB)

* Ejecutar MongoDB localmente
* Conexión usada:

```
mongodb://localhost:27017/ventas_tecnologia
```

---

# 👥 Trabajo en Equipo (Tareas)

## 👤 Danny (Líder / Integración)

* Supervisar estructura del proyecto
* Validar endpoints
* Integrar módulos (productos, ventas, etc.)
* Resolver conflictos de código

## 👤 Kecni (Productos - Backend)

* Completar CRUD de productos

  * GET
  * POST
  * PUT
  * DELETE
* Validaciones básicas

## 👤 Sayuri (Ventas - Backend)

* Crear módulo ventas
* Relacionar productos con ventas
* Endpoints de ventas

## 👤 Melany (Categorías)

* CRUD de categorías
* Relacionar productos con categorías

## 👤 Andrés (Dashboard)

* Crear métricas básicas
* Mostrar resumen de ventas

## 👤 Diego (Frontend)

* Consumir API (`/productos`)
* Mostrar lista de productos
* Crear interfaz básica

---

# 📋 Checklist de Trabajo

## 🔹 Backend

* [ ] Levantar servidor
* [ ] Conectar MongoDB
* [ ] Probar `/api`
* [ ] Probar `/productos`
* [ ] Crear producto (POST)

---

## 🔹 Frontend

* [ ] Ejecutar proyecto
* [ ] Conectar con API
* [ ] Mostrar productos

---

## 🔹 Equipo

* [ ] No modificar estructura base
* [ ] Trabajar en su módulo asignado
* [ ] Usar ramas individuales
* [ ] Hacer commits claros

---

# ⚠️ Reglas del Proyecto

* No romper endpoints existentes
* No cambiar nombres de carpetas
* Probar antes de hacer push
* Mantener código limpio

---

# 🔥 Flujo de Trabajo Git

## Rama principal de trabajo:

```bash
develop
```

## Crear rama personal:

```bash
git checkout develop
git pull origin develop
git checkout -b feature/nombre-modulo
```

Ejemplos:

```bash
feature/productos
feature/ventas
feature/frontend
```

---

# 📌 Notas

* El backend debe estar corriendo para que el frontend funcione
* MongoDB se crea automáticamente al insertar datos

---
