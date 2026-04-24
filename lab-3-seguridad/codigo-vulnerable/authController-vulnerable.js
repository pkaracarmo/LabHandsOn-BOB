// ⚠️ CÓDIGO VULNERABLE - SOLO PARA PROPÓSITOS EDUCATIVOS
// Este archivo contiene vulnerabilidades intencionales para practicar con Bob

const User = require('../../lab-1-ask-mode/src/models/User');
const jwt = require('jsonwebtoken');

// 🔴 VULNERABILIDAD 1: Hardcoded Secret Key
const JWT_SECRET = 'my-super-secret-key-12345'; // CWE-798

// Register new user
exports.register = async (req, res) => {
  try {
    // 🔴 VULNERABILIDAD 2: No Input Validation
    const { username, email, password } = req.body; // CWE-20
    // No se valida formato de email, longitud de password, etc.

    // 🔴 VULNERABILIDAD 3: Password almacenado sin hash
    const user = new User({
      username,
      email,
      password // CWE-256 - Debería usar bcrypt
    });

    await user.save();

    // 🟡 VULNERABILIDAD 4: Token sin expiración
    const token = jwt.sign(
      { userId: user._id },
      JWT_SECRET
      // Falta: { expiresIn: '1h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        password: user.password // 🔴 VULNERABILIDAD 5: Expone password en respuesta
      }
    });

  } catch (error) {
    // 🟡 VULNERABILIDAD 6: Information Disclosure
    res.status(500).json({ 
      error: 'Registration failed',
      details: error.message, // CWE-209 - Expone detalles internos
      stack: error.stack // 🔴 Expone stack trace completo
    });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    // 🔴 VULNERABILIDAD 7: No Rate Limiting
    // Sin límite de intentos de login - permite ataques de fuerza bruta
    
    const { email, password } = req.body;

    // 🔴 VULNERABILIDAD 8: User Enumeration
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ 
        error: 'User not found' // CWE-203 - Revela si el usuario existe
      });
    }

    // 🔴 VULNERABILIDAD 9: Comparación de password insegura
    if (user.password !== password) { // CWE-327 - Debería usar bcrypt.compare
      return res.status(401).json({ 
        error: 'Invalid password' // También revela que el usuario existe
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      JWT_SECRET
    );

    // 🟢 VULNERABILIDAD 10: Verbose Logging
    console.log(`User ${user.email} logged in with password: ${password}`); // CWE-532

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Login failed',
      details: error.message
    });
  }
};

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    // 🔴 VULNERABILIDAD 11: No Authorization Check
    // Cualquier usuario autenticado puede ver cualquier perfil
    const userId = req.params.userId || req.user.userId;
    
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // 🔴 VULNERABILIDAD 12: Expone información sensible
    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        password: user.password, // Nunca debería exponerse
        createdAt: user.createdAt,
        __v: user.__v // Información interna de MongoDB
      }
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to get profile',
      details: error.message
    });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.params.userId;
    
    // 🔴 VULNERABILIDAD 13: Mass Assignment
    // Permite actualizar cualquier campo, incluyendo role, isAdmin, etc.
    const updates = req.body; // CWE-915
    
    const user = await User.findByIdAndUpdate(
      userId,
      updates, // Sin filtrar campos permitidos
      { new: true }
    );

    res.json({
      message: 'Profile updated',
      user
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Update failed',
      details: error.message
    });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    
    // 🔴 VULNERABILIDAD 14: No Soft Delete
    // Elimina permanentemente sin posibilidad de recuperación
    await User.findByIdAndDelete(userId);

    res.json({ 
      message: 'User deleted permanently',
      deletedUserId: userId // Confirma el ID eliminado
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Delete failed',
      details: error.message
    });
  }
};

// Logout (placeholder)
exports.logout = async (req, res) => {
  // 🔴 VULNERABILIDAD 15: No Token Blacklist
  // Los tokens JWT no se pueden invalidar
  // Un token robado seguirá siendo válido hasta que expire
  
  res.json({ 
    message: 'Logged out successfully',
    note: 'Token is still valid until expiration'
  });
};

module.exports = exports;

// Made with Bob
