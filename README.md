# 🛒 Rantec

Proyecto Fullstack desarrollado con arquitectura modular (Backend + Frontend) para la gestión de productos, ventas y categorías.

---

# 🚀 Estado del Proyecto

* ✅ Backend funcional
* ✅ MongoDB Atlas conectado (nube)
* ✅ Endpoint base activo
* ✅ Módulo productos completo (GET, POST, PUT, DELETE)
* ✅ Módulo usuarios con autenticación JWT
* ✅ Middlewares implementados (auth, error, logger)
* ⏳ Desarrollo en equipo en progreso

---

# ⚙️ Requisitos

* Node.js
* Git
* VS Code
* MongoDB Atlas

---

# 🧱 Instalación del Proyecto

## 🔹 Clonar repositorio

git clone <URL_DEL_REPO>
cd Rantec

---

# 🖥️ Backend

## 🔹 Instalación

cd backend
npm install

## 🔹 Configurar variables de entorno

Crear un archivo .env dentro de la carpeta backend/ con el siguiente contenido:

PORT=4000
MONGO_URI=mongodb+srv://dleivatovar_db_user:daniellt26@cluster0.4v9xhcs.mongodb.net/ventas_tecnologia?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=rantec_secret_2026

⚠️ El archivo .env no se sube a GitHub. Cada integrante debe crearlo manualmente.

## 🔹 Ejecutar servidor

npm run dev

Deberías ver:
Servidor en http://localhost:4000
conectado a la base de datos MongoDB

## 🔹 Endpoints disponibles

* API base: http://localhost:4000/api
* Productos: http://localhost:4000/api/productos
* Usuarios: http://localhost:4000/api/usuarios
* Ventas: http://localhost:4000/api/ventas
* Categorías: http://localhost:4000/api/categorias

---

# 🔐 Autenticación

El proyecto usa JWT para proteger los endpoints. Para trabajar necesitas obtener un token haciendo login.

## 🔹 Login

POST http://localhost:4000/api/usuarios/login

Body:
{
  "email": "tu-email@rantec.com",
  "password": "123456"
}

Copia el token que te devuelve y úsalo en el header de cada petición:

Header:
authorization: eyJhbGci...

## 🔹 Cuentas del equipo

| Integrante | Email | Password | Rol |
|---|---|---|---|
| Danny | danny@rantec.com | 123456 | admin |
| Melany | melany@rantec.com | 123456 | admin |
| Diego | diego@rantec.com | 123456 | vendedor |
| Kecni | kecni@rantec.com | 123456 | vendedor |
| Sayuri | sayuri@rantec.com | 123456 | vendedor |
| Andrés | andres@rantec.com | 123456 | vendedor |

## 🔹 Rutas protegidas

| Endpoint | Sin token | Vendedor | Admin |
|---|---|---|---|
| GET /api/productos | ✅ | ✅ | ✅ |
| POST /api/productos | ❌ | ✅ | ✅ |
| PUT /api/productos/:id | ❌ | ✅ | ✅ |
| DELETE /api/productos/:id | ❌ | ❌ | ✅ |
| GET /api/usuarios | ❌ | ❌ | ✅ |
| POST /api/usuarios/registro | ✅ | ✅ | ✅ |
| POST /api/usuarios/login | ✅ | ✅ | ✅ |
| DELETE /api/usuarios/:id | ❌ | ❌ | ✅ |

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
* La base de datos ventas_tecnologia se crea automáticamente al insertar datos
* Conexión configurada en el archivo .env del backend

⚠️ Si tienes problemas de conexión, verifica que tu DNS esté configurado en 8.8.8.8 y 8.8.4.4

---

# 👥 Trabajo en Equipo (Tareas)

## 👤 Danny (Líder + Backend — Productos + Usuarios)

* Supervisar estructura del proyecto
* Resolver conflictos de código
* Integrar todos los módulos
* ✅ CRUD completo de productos
* ✅ CRUD usuarios con autenticación JWT
* ✅ Middlewares auth, error y logger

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
* [x] CRUD productos completo — Danny
* [x] CRUD usuarios con JWT — Danny
* [x] Middlewares auth, error, logger — Danny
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
* No compartir el token fuera del equipo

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
* MongoDB Atlas se conecta automáticamente con el .env configurado
* Frontend corre en el puerto 5173 (Vite + React)
* Backend corre en el puerto 4000 (Express)
* Si hay error de DNS, cambiar DNS a 8.8.8.8 en configuración de red
* El token JWT expira en 8 horas, hacer login de nuevo si expira

---