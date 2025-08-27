// ordersController.js
// Maneja creación y listado de órdenes
const { parseBody } = require('../utils/parseBody');
const { sendJson } = require('../utils/sendJson');
const pool = require('../database');

async function handleOrders(req, res) {
    // Aquí se controlarán:
    // GET /orders -> listar órdenes
    // POST /orders -> crear nueva orden
    sendJson(res, 200, { message: 'Controlador de órdenes listo' });
}

module.exports = { handleOrders };
