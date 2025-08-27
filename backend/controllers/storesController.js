// storesController.js
// CRUD de tiendas
const { parseBody } = require('../utils/parseBody');
const { sendJson } = require('../utils/sendJson');
const pool = require('../database');

async function handleStores(req, res) {
    // Aquí se controlarán:
    // GET /stores -> listar tiendas
    // POST /stores -> crear tienda
    // PUT /stores/:id -> actualizar
    // DELETE /stores/:id -> eliminar
    sendJson(res, 200, { message: 'Controlador de tiendas listo' });
}

module.exports = { handleStores };
