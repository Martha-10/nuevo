// authController.js
// Maneja login y registro
const { parseBody } = require('../utils/parseBody');
const { sendJson } = require('../utils/sendJson');
const pool = require('../database');
const bcrypt = require('bcrypt');

async function handleAuth(req, res) {
    if (req.method === 'POST' && req.url === '/auth/register') {
       return sendJson(res, 501, { message: 'Registro no implementado' });
    } else if (req.method === 'POST' && req.url === '/auth/login') {
        // Aquí irá la lógica para login
        // Pasos: parsear body, buscar usuario, comparar password
    } else {
        return sendJson(res, 404, { message: 'Ruta de autenticación no encontrada' });
    }
}

module.exports = { handleAuth };
