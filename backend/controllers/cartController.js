// cartController.js
// Maneja el carrito
const { parseBody } = require('../utils/parseBody');
const { sendJson } = require('../utils/sendJson');
const pool = require('../database');

async function handleCart(req, res) {
    // Aquí se controlarán:
    // GET /cart -> ver carrito
    // POST /cart -> añadir producto
    // DELETE /cart/:id -> eliminar producto del carrito
    sendJson(res, 200, { message: 'Controlador de carrito listo' });
}

module.exports = { handleCart };
