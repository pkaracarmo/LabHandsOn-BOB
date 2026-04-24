// TODO: Implementar rutas del carrito con Bob
// Requisitos:
// - POST /api/cart/add - Agregar producto al carrito
// - DELETE /api/cart/remove/:productId - Eliminar producto
// - GET /api/cart - Obtener carrito del usuario
// - DELETE /api/cart/clear - Vaciar carrito
// - PUT /api/cart/update/:productId - Actualizar cantidad
// - Todas las rutas deben requerir autenticación

const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
// const authMiddleware = require('../../../lab-1-ask-mode/src/middleware/auth');

// TODO: Implementar rutas
// Ejemplo:
// router.post('/cart/add', authMiddleware, cartController.addToCart);

// TODO: POST /api/cart/add
// Agregar producto al carrito
// Body: { productId, quantity }

// TODO: DELETE /api/cart/remove/:productId
// Eliminar producto del carrito

// TODO: GET /api/cart
// Obtener carrito del usuario actual

// TODO: DELETE /api/cart/clear
// Vaciar el carrito

// TODO: PUT /api/cart/update/:productId
// Actualizar cantidad de un producto
// Body: { quantity }

module.exports = router;

// Made with Bob
