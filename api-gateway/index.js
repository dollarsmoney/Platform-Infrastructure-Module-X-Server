const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
// Note: We don't use app.use(express.json()) here globally because http-proxy-middleware
// needs the raw body to forward the requests properly for typical POST/PUT endpoints.

app.get('/', (req, res) => {
    res.send('API Gateway is running');
});

// Route /api/register and /api/login -> User Service
app.use(createProxyMiddleware(['/api/register', '/api/login'], { target: 'http://user-service:5000', changeOrigin: true }));

// Route /api/products -> Product Service
app.use(createProxyMiddleware('/api/products', { target: 'http://product-service:3001', changeOrigin: true }));

// Route /api/orders -> Order Service
app.use(createProxyMiddleware('/api/orders', { target: 'http://order-service:8081', changeOrigin: true }));

// Route /api/pay -> Payment Service
app.use(createProxyMiddleware('/api/pay', { target: 'http://payment-service:8082', changeOrigin: true }));

app.listen(PORT, () => {
    console.log(`API Gateway listening on port ${PORT}`);
});
