const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Secret key for JWT (SECURITY ISSUE: Should be in environment variable)
const JWT_SECRET = 'my-super-secret-key-12345';

/**
 * Register a new user
 */
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // SECURITY ISSUE: No input validation
    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (existingUser) {
      return res.status(400).json({ 
        error: 'User already exists' 
      });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password // Password will be hashed by the model's pre-save hook
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: user.toPublicJSON()
    });

  } catch (error) {
    // SECURITY ISSUE: Exposing internal error details
    res.status(500).json({ 
      error: 'Registration failed',
      details: error.message 
    });
  }
};

/**
 * Login user
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // SECURITY ISSUE: No rate limiting on login attempts
    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      // SECURITY ISSUE: Revealing whether user exists
      return res.status(401).json({ 
        error: 'User not found' 
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      // SECURITY ISSUE: Different error message reveals password is wrong
      return res.status(401).json({ 
        error: 'Invalid password' 
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: user.toPublicJSON()
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Login failed',
      details: error.message 
    });
  }
};

/**
 * Get current user profile
 */
exports.getProfile = async (req, res) => {
  try {
    // User is attached to request by auth middleware
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ 
        error: 'User not found' 
      });
    }

    res.json({
      user: user.toPublicJSON()
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch profile',
      details: error.message 
    });
  }
};

/**
 * Update user profile
 */
exports.updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, address } = req.body;

    // SECURITY ISSUE: No validation of input data
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ 
        error: 'User not found' 
      });
    }

    // Update profile fields
    if (firstName) user.profile.firstName = firstName;
    if (lastName) user.profile.lastName = lastName;
    if (phone) user.profile.phone = phone;
    if (address) user.profile.address = address;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: user.toPublicJSON()
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update profile',
      details: error.message 
    });
  }
};

/**
 * Middleware to verify JWT token
 */
exports.verifyToken = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ 
        error: 'No token provided' 
      });
    }

    // SECURITY ISSUE: No token blacklist for logout
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Attach user info to request
    req.userId = decoded.userId;
    req.userRole = decoded.role;

    next();

  } catch (error) {
    // SECURITY ISSUE: Exposing JWT errors
    return res.status(401).json({ 
      error: 'Invalid token',
      details: error.message 
    });
  }
};

/**
 * Middleware to check if user is admin
 */
exports.isAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ 
      error: 'Access denied. Admin only.' 
    });
  }
  next();
};

// Made with Bob
