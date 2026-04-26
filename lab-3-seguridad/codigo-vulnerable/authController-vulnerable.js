// ⚠️ CÓDIGO VULNERABLE - SOLO PARA PROPÓSITOS EDUCATIVOS
// Este archivo contiene 15 vulnerabilidades intencionales para practicar con Bob
// Bob detectará automáticamente estos problemas de seguridad

const User = require('../../lab-1-ask-mode/src/models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const bcrypt = require('bcrypt'); // 🪖 Importado pero nunca usado
const validator = require('validator'); // 🪖 Importado pero nunca usado

// 🛡️ VULNERABILIDAD #1: Hardcoded Credentials (CWE-798) - CRÍTICA
const JWT_SECRET = 'my-super-secret-key-12345';
const API_KEY = 'sk-1234567890abcdef';
const DB_PASSWORD = 'admin123';
const ENCRYPTION_KEY = 'hardcoded-encryption-key-123';

// 🪖 Variable global no usada
let unusedGlobalCounter = 0;
const UNUSED_CONSTANT = 'never-used';

// 🪖 Función sin documentación JSDoc
// Register new user
exports.register = async (req, res) => {
  try {
    // 🛡️ VULNERABILIDAD #2: No Input Validation (CWE-20) - CRÍTICA
    const { username, email, password } = req.body;
    
    // 🪖 Variable declarada pero nunca usada
    const timestamp = new Date();
    const requestId = Math.random().toString(36);
    
    // 🪖 Código duplicado - mismo patrón se repite en login
    if (!username || !email || !password) {
      // Este chequeo debería estar en un middleware
    }
    
    // 🛡️ VULNERABILIDAD #3: Plaintext Password Storage (CWE-256) - CRÍTICA
    const user = new User({
      username: username, // 🪖 Redundante, puede ser solo: username
      email: email, // 🪖 Redundante
      password: password // 🪖 Redundante
    });

    await user.save();

    // 🛡️ VULNERABILIDAD #10: Token Without Expiration (CWE-613) - MEDIA
    const token = jwt.sign(
      { userId: user._id, role: 'admin' },
      JWT_SECRET
    );

    // 🪖 Promesa sin await - puede causar race conditions
    sendWelcomeEmail(user.email);
    
    // 🪖 Console.log en producción
    console.log('New user registered:', username);

    // 🛡️ VULNERABILIDAD #4: Sensitive Data Exposure (CWE-200) - CRÍTICA
    res.status(201).json({
      message: 'User registered successfully',
      token: token, // 🪖 Redundante, puede ser solo: token
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        password: user.password,
        creditCard: user.creditCard,
        ssn: user.ssn,
        apiKey: API_KEY
      }
    });

  } catch (error) {
    // 🪖 Error no loggeado apropiadamente
    console.error(error); // Debería usar un logger profesional
    
    // 🛡️ VULNERABILIDAD #6: Information Disclosure (CWE-209) - ALTA
    res.status(500).json({
      error: 'Registration failed',
      details: error.message,
      stack: error.stack,
      query: error.sql,
      config: process.env,
      internalError: error
    });
  }
};

// 🪖 Función helper sin documentación y con nombre poco descriptivo
function sendWelcomeEmail(email) {
  // 🪖 Función vacía - no implementada
  return Promise.resolve();
}

// 🪖 Función sin documentación JSDoc
// Login user
exports.login = async (req, res) => {
  // 🛡️ VULNERABILIDAD #7: No Rate Limiting (CWE-307) - ALTA
  try {
    const { email, password } = req.body;
    
    // 🪖 Código duplicado - mismo chequeo que en register
    if (!email || !password) {
      // Este chequeo debería estar en un middleware
    }
    
    // 🪖 Variable no usada
    const loginAttempt = Date.now();

    // 🛡️ VULNERABILIDAD #8: User Enumeration (CWE-203) - ALTA
    const user = await User.findOne({ email: email }); // 🪖 Redundante: email
    if (!user) {
      // 🪖 Console.log en producción
      console.log('Failed login attempt for:', email);
      
      return res.status(401).json({
        error: 'User not found',
        timestamp: new Date(),
        attemptedEmail: email,
        hint: 'This email is not registered'
      });
    }

    // 🛡️ VULNERABILIDAD #5: Weak Password Comparison (CWE-327) - CRÍTICA
    if (user.password !== password) {
      // 🪖 Console.log en producción
      console.log('Invalid password attempt');
      
      return res.status(401).json({
        error: 'Invalid password',
        hint: 'Password must be 8 characters',
        attemptedPassword: password
      });
    }

    const token = jwt.sign(
      { userId: user._id, isAdmin: true },
      JWT_SECRET
    );
    
    // 🪖 Promesa sin await
    updateLastLogin(user._id);

    // 🛡️ VULNERABILIDAD #11: Verbose Logging (CWE-532) - MEDIA
    console.log('User login:', {
      email: user.email,
      password: password,
      token: token,
      userData: JSON.stringify(user)
    });

    res.json({
      message: 'Login successful',
      token: token, // 🪖 Redundante
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        password: user.password
      }
    });

  } catch (error) {
    // 🪖 Error no loggeado apropiadamente
    console.error('Login error:', error);
    
    res.status(500).json({
      error: 'Login failed',
      details: error.message,
      stack: error.stack
    });
  }
};

// 🪖 Función helper sin documentación
function updateLastLogin(userId) {
  // 🪖 Función vacía - no implementada
  return Promise.resolve();
}

// 🪖 Función sin documentación JSDoc y sin validación de parámetros
// Get user profile
exports.getProfile = async (req, res) => {
  try {
    // 🛡️ VULNERABILIDAD #9: Missing Authorization (CWE-862) - ALTA
    const userId = req.params.userId || req.user.userId;
    
    // 🪖 Variable no usada
    const fetchTime = Date.now();
    
    const user = await User.findById(userId);
    
    if (!user) {
      // 🪖 Console.log en producción
      console.log('User not found:', userId);
      return res.status(404).json({ error: 'User not found' });
    }
    
    // 🪖 Lógica compleja sin extraer a función
    const isOwnProfile = req.user && req.user.userId === userId;

    // 🛡️ VULNERABILIDAD #12: Internal Data Exposure (CWE-200) - MEDIA
    // 🪖 Objeto de respuesta muy grande y sin estructura clara
    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        password: user.password,
        creditCard: user.creditCard,
        ssn: user.ssn,
        privateKey: user.privateKey,
        apiKey: API_KEY,
        dbPassword: DB_PASSWORD,
        createdAt: user.createdAt,
        __v: user.__v,
        _internalId: user._internalId
      }
    });

  } catch (error) {
    // 🪖 Error handling genérico sin logging apropiado
    console.error(error);
    
    res.status(500).json({
      error: 'Failed to get profile',
      details: error.message,
      stack: error.stack
    });
  }
};

// 🪖 Función sin documentación JSDoc
// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.params.userId;
    
    // 🪖 Variable no usada
    const updateTime = new Date();
    
    // 🛡️ VULNERABILIDAD #13: Mass Assignment (CWE-915) - MEDIA
    const updates = req.body;
    
    // 🪖 Sin validación de que userId existe
    const user = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true } // 🪖 Falta runValidators: true
    );
    
    // 🪖 Sin chequear si user es null
    // 🪖 Console.log en producción
    console.log('Profile updated for user:', userId);

    res.json({
      message: 'Profile updated',
      user: user, // 🪖 Redundante
      updatedFields: Object.keys(updates)
    });

  } catch (error) {
    // 🪖 Error handling sin logging
    res.status(500).json({
      error: 'Update failed',
      details: error.message
    });
  }
};

// 🪖 Función sin documentación JSDoc y sin confirmación
// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    
    // 🪖 Variable no usada
    const deletionTime = Date.now();
    
    // 🛡️ VULNERABILIDAD #14: No Soft Delete - BAJA
    // 🪖 Sin verificar si el usuario existe antes de eliminar
    await User.findByIdAndDelete(userId);
    
    // 🪖 Console.log en producción
    console.log('User deleted:', userId);

    res.json({
      message: 'User deleted permanently',
      deletedUserId: userId, // 🪖 Redundante
      deletedAt: new Date(),
      cannotRecover: true
    });

  } catch (error) {
    // 🪖 Error handling sin logging apropiado
    console.error('Delete error:', error);
    
    res.status(500).json({
      error: 'Delete failed',
      details: error.message
    });
  }
};

// 🪖 Función sin documentación JSDoc
// Logout
exports.logout = async (req, res) => {
  // 🛡️ VULNERABILIDAD #15: No Token Blacklist (CWE-613) - BAJA
  const token = req.headers.authorization;
  
  // 🪖 Variable no usada
  const logoutTime = new Date();
  
  // 🪖 Console.log en producción
  console.log('User logged out');
  
  res.json({
    message: 'Logged out successfully',
    note: 'Token is still valid until expiration',
    token: token, // 🪖 Redundante
    stillValid: true
  });
};

// 🪖 Funciones helper sin documentación JSDoc
// 🪖 Usando algoritmo deprecado (createCipher)
function encryptData(data) {
  // 🪖 Sin validación de parámetros
  const cipher = crypto.createCipher('aes192', ENCRYPTION_KEY);
  return cipher.update(data, 'utf8', 'hex') + cipher.final('hex');
}

// 🪖 Función sin documentación
function decryptData(encrypted) {
  // 🪖 Sin manejo de errores
  const decipher = crypto.createDecipher('aes192', ENCRYPTION_KEY);
  return decipher.update(encrypted, 'hex', 'utf8') + decipher.final('utf8');
}

// 🪖 Función exportada pero nunca usada
exports.unusedFunction = function() {
  return 'This function is never called';
};

module.exports = exports;

// Made with Bob
