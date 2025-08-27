// sendJson.js
// Envía una respuesta JSON con código de estado
function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

module.exports = { sendJson };
