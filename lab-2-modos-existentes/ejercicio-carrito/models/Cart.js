// TODO: Implementar modelo Cart con Bob
// Requisitos:
// - Referencia al usuario
// - Array de items (producto, cantidad, precio)
// - Método para calcular total
// - Validación de stock

const mongoose = require('mongoose');

const CartSchema = new mongoose.Schema({
  // TODO: Agregar campos necesarios
  // Sugerencias:
  // - userId: referencia a User
  // - items: array de objetos con productId, quantity, price
  // - createdAt, updatedAt: timestamps
});

// TODO: Agregar métodos
// Sugerencias:
// - calculateTotal(): calcular el total del carrito
// - addItem(productId, quantity): agregar producto
// - removeItem(productId): eliminar producto
// - updateQuantity(productId, quantity): actualizar cantidad
// - clear(): vaciar carrito

CartSchema.methods.calculateTotal = function() {
  // TODO: Implementar cálculo del total
  return 0;
};

module.exports = mongoose.model('Cart', CartSchema);

// Made with Bob
