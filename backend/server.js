// server.js
// Servidor HTTP con enrutamiento manual (sin Express)
const http = require('http');
const url = require('url');
const { handleAuth } = require('./controllers/authController');
const { handleUsers } = require('./controllers/usersController');
const { handleStores } = require('./controllers/storesController');
const { handleProducts } = require('./controllers/productsController');
const { handleOrders } = require('./controllers/ordersController');
const { handleCart } = require('./controllers/cartController');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    // Rutas principales
    if (path.startsWith('/auth')) return handleAuth(req, res);
    if (path.startsWith('/users')) return handleUsers(req, res);
    if (path.startsWith('/stores')) return handleStores(req, res);
    if (path.startsWith('/products')) return handleProducts(req, res);
    if (path.startsWith('/orders')) return handleOrders(req, res);
    if (path.startsWith('/cart')) return handleCart(req, res);

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Ruta no encontrada' }));
});

server.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));
