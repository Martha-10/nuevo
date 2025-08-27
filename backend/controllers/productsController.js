// productsController.js
// CRUD de productos
const { parseBody } = require('../utils/parseBody');
const { sendJson } = require('../utils/sendJson');
const pool = require('../database');

async function handleProducts(req, res) {
    // Aquí se controlarán:
    // GET /products -> listar productos
    // POST /products -> crear producto
    // PUT /products/:id -> actualizar
    // DELETE /products/:id -> eliminar
    sendJson(res, 200, { message: 'Controlador de productos listo' });
}

module.exports = { handleProducts };
