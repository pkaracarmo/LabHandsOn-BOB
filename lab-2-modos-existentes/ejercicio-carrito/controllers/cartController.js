// TODO: Implementar CartController con Bob
// Requisitos:
// - addToCart: Agregar producto al carrito
// - removeFromCart: Eliminar producto del carrito
// - getCart: Obtener carrito del usuario
// - clearCart: Vaciar el carrito
// - updateQuantity: Actualizar cantidad de un producto

const Cart = require('../models/Cart');
const Product = require('../../../lab-1-ask-mode/src/models/Product');

// TODO: Implementar addToCart
exports.addToCart = async (req, res) => {
  try {
    // TODO: Implementar lógica
    // 1. Obtener userId del token/sesión
    // 2. Validar que el producto existe
    // 3. Validar stock disponible
    // 4. Agregar al carrito o actualizar cantidad
    // 5. Retornar carrito actualizado
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// TODO: Implementar removeFromCart
exports.removeFromCart = async (req, res) => {
  try {
    // TODO: Implementar lógica
    // 1. Obtener userId y productId
    // 2. Buscar carrito del usuario
    // 3. Eliminar producto del array de items
    // 4. Retornar carrito actualizado
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// TODO: Implementar getCart
exports.getCart = async (req, res) => {
  try {
    // TODO: Implementar lógica
    // 1. Obtener userId
    // 2. Buscar carrito con populate de productos
    // 3. Calcular total
    // 4. Retornar carrito
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// TODO: Implementar clearCart
exports.clearCart = async (req, res) => {
  try {
    // TODO: Implementar lógica
    // 1. Obtener userId
    // 2. Vaciar array de items
    // 3. Retornar confirmación
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// TODO: Implementar updateQuantity
exports.updateQuantity = async (req, res) => {
  try {
    // TODO: Implementar lógica
    // 1. Obtener userId, productId y nueva cantidad
    // 2. Validar stock disponible
    // 3. Actualizar cantidad en el carrito
    // 4. Retornar carrito actualizado
    
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Made with Bob
