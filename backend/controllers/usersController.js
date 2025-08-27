// usersController.js
// CRUD de usuarios (solo admin)
const { parseBody } = require('../utils/parseBody');
const { sendJson } = require('../utils/sendJson');
const pool = require('../database');

async function handleUsers(req, res) {
    // Aquí se controlarán:
    // GET /users -> listar usuarios
    // POST /users -> crear usuario
    // PUT /users/:id -> actualizar
    // DELETE /users/:id -> eliminar
    sendJson(res, 200, { message: 'Controlador de usuarios listo' });
}

module.exports = { handleUsers };
