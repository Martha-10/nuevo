✅ README.md
# onHeels - E-commerce Básico (Node.js + MySQL + JS Puro)

Este proyecto es una plataforma de e-commerce simple para microempresarios, desarrollada **sin frameworks**, utilizando:
- **Backend**: Node.js con HTTP nativo y MySQL.
- **Frontend**: HTML, CSS y JavaScript puro.

Incluye:
- Autenticación (login/register)
- Roles: `admin`, `seller`, `customer`
- CRUD de usuarios, tiendas y productos
- Carrito y órdenes

---

## ✅ 1. Requisitos previos
- **Node.js** (v14 o superior)
- **MySQL** instalado y en ejecución
- Navegador web (para el frontend)

---

## ✅ 2. Configurar la Base de Datos
1. Crea la base de datos en MySQL:
   ```sql
   CREATE DATABASE onHeels_db;


Ejecuta el script onheels.sql incluido en backend/:

mysql -u root -p onHeels_db < backend/onheels.sql


⚠️ Cambia root y la contraseña si es necesario.

Asegúrate de que el archivo backend/database.js tiene tus credenciales:

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Cambiar si es necesario
    password: '',      // Agregar si aplica
    database: 'onHeels_db'
});

✅ 3. Instalar dependencias del Backend

Ve a la carpeta backend/:

cd backend


Inicializa el proyecto (si no está hecho):

npm init -y


Instala las dependencias necesarias:

npm install mysql2 bcrypt

✅ 4. Levantar el Backend

Desde backend/ ejecuta:

node server.js


El servidor quedará corriendo en:

http://localhost:3000

✅ 5. Levantar el Frontend

Ve a la carpeta frontend/.

Abre el archivo index.html en tu navegador con Live Server (en VS Code) o cualquier servidor local.

⚠️ Si abres el HTML directamente (file://), las peticiones fetch pueden fallar por CORS. Usa Live Server para evitar problemas.

✅ 6. Estructura de Carpetas
onHeels/
│
├── backend/
│   ├── database.js
│   ├── server.js
│   ├── controllers/
│   ├── utils/
│   ├── routes/ (opcional)
│   ├── onheels.sql
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── css/
│   └── js/
│
└── README.md

✅ 7. Rutas principales del Backend

Auth:

POST /auth/register → Registro de usuario

POST /auth/login → Login

Users (admin):

GET /users → Lista de usuarios

POST /users → Crear usuario

PUT /users/:id → Actualizar usuario

DELETE /users/:id → Eliminar usuario

Stores:

GET /stores

POST /stores

PUT /stores/:id

DELETE /stores/:id

Products:

GET /products

POST /products

PUT /products/:id

DELETE /products/:id

Orders:

POST /orders → Crear orden

GET /orders → Ver órdenes

Cart:

POST /cart/add

GET /cart

✅ 8. Usuarios y roles por defecto

Cuando se ejecuta el script SQL:

Se crean roles: admin, seller, customer.

Se puede insertar un usuario admin manualmente en la tabla users o mediante el endpoint /auth/register.

✅ 9. Ejemplo para probar en Postman

Registro:

POST /auth/register
{
  "username": "admin",
  "password": "123456",
  "role": "admin"
}


Login:

POST /auth/login
{
  "username": "admin",
  "password": "123456"
}

✅ 10. Notas importantes

No hay frameworks: puro Node.js (HTTP nativo).

No hay ORM: conexión directa con MySQL usando mysql2.

Para probar el frontend, usa Live Server para evitar problemas de CORS.