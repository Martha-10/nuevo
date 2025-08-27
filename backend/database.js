// database.js
// Conexión a MySQL usando mysql2 (sin frameworks)
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',       // Ajusta según tu configuración
    password: '1234',       // Ajusta si tienes password
    database: 'onHeels_db'
});

module.exports = pool;
