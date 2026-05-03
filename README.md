# 🛒 Rantec

Proyecto Fullstack desarrollado con arquitectura modular (Backend + Frontend) para la gestión de productos, ventas y categorías.

---

# 🚀 Estado del Proyecto

* ✅ Backend funcional
* ✅ MongoDB Atlas conectado (nube)
* ✅ Endpoint base activo
* ✅ Módulo productos (GET, POST)
* ⏳ Desarrollo en equipo en progreso

---

# ⚙️ Requisitos

* Node.js
* Git
* VS Code
* Mongo.db.atlas



---

# 🧱 Instalación del Proyecto

## 🔹 Clonar repositorio

git clone <URL_DEL_REPO>
cd gestor_ventas_tecnologia

---

# 🖥️ Backend

## 🔹 Instalación

cd backend
npm install

## 🔹 Configurar variables de entorno

Crear un archivo `.env` dentro de la carpeta `backend/` con el siguiente contenido:

PORT=4000
MONGO_URI=mongodb+srv://dleivatovar_db_user:daniellt26@cluster0.4v9xhcs.mongodb.net/ventas_tecnologia?retryWrites=true&w=majority&appName=Cluster0

> ⚠️ El archivo `.env` no se sube a GitHub. Cada integrante debe crearlo manualmente.

## 🔹 Ejecutar servidor

npm run dev

Deberías ver:
Servidor en http://localhost:4000
conectado a la base de datos MongoDB

## 🔹 Endpoints disponibles

* API base: http://localhost:4000/api
* Productos: http://localhost:4000/api/productos
* Ventas: http://localhost:4000/api/ventas
* Categorías: http://localhost:4000/api/categorias

---

# 🌐 Frontend

## 🔹 Instalación

cd frontend
npm install

## 🔹 Ejecutar

npm run dev

## 🔹 URL

http://localhost:5173

---

# 🗄️ Base de Datos (MongoDB Atlas)

* La base de datos está en la nube con MongoDB Atlas
* No necesitas instalar MongoDB localmente
* Todos los integrantes se conectan a la misma base de datos
* La base de datos `ventas_tecnologia` se crea automáticamente al insertar datos
* Conexión configurada en el archivo `.env` del backend

> ⚠️ Si tienes problemas de conexión, verifica que tu DNS esté configurado en 8.8.8.8 y 8.8.4.4

---

# 👥 Trabajo en Equipo (Tareas)

## 👤 Danny (Líder + Backend — Productos)

* Supervisar estructura del proyecto
* Resolver conflictos de código
* Integrar todos los módulos
* Completar CRUD de productos (GET, POST, PUT, DELETE)
* Validaciones de productos

## 👤 Melany (Backend — Ventas + Categorías)

* Crear módulo ventas
* Relacionar productos con ventas
* Endpoints de ventas
* CRUD de categorías
* Relacionar productos con categorías

## 👤 Diego (Frontend — Líder UI)

* Estructura base del frontend
* Consumir API (/productos)
* Mostrar lista de productos
* Crear interfaz principal

## 👤 Kecni (Frontend — Componentes)

* Apoyar a Diego con componentes de productos
* Crear componentes reutilizables

## 👤 Sayuri (Frontend — Formularios)

* Formularios de ventas y categorías

## 👤 Andrés (Frontend — Dashboard)

* Crear métricas básicas
* Mostrar resumen de ventas
* Gráficos y estadísticas

---

# 📋 Checklist de Trabajo

## 🔹 Backend

* [x] Levantar servidor
* [x] Conectar MongoDB Atlas
* [x] Probar /api
* [x] Probar /api/productos
* [ ] CRUD productos completo — Danny
* [ ] CRUD ventas — Melany
* [ ] CRUD categorías — Melany

## 🔹 Frontend

* [x] Ejecutar proyecto
* [ ] Conectar con API — Diego
* [ ] Mostrar lista de productos — Diego
* [ ] Formularios de ventas y categorías — Sayuri
* [ ] Componentes de productos — Kecni
* [ ] Dashboard con métricas — Andrés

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

## Rama principal de trabajo: develop

## Crear rama personal:

git checkout develop
git pull origin develop
git checkout -b feature/nombre-modulo

Ejemplos:
feature/danny-productos
feature/melany-ventas
feature/melany-categorias
feature/diego-frontend
feature/kecni-componentes
feature/sayuri-formularios
feature/andres-dashboard

---

# 📌 Notas

* El backend debe estar corriendo para que el frontend funcione
* MongoDB Atlas se conecta automáticamente con el `.env` configurado
* Frontend corre en el puerto 5173 (Vite + React)
* Backend corre en el puerto 4000 (Express)
* Si hay error de DNS, cambiar DNS a 8.8.8.8 en configuración de red

---