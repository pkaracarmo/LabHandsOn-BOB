const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const productController = require('../controllers/productController');

// ============================================
// Authentication Routes
// ============================================

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/auth/register', authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/auth/login', authController.login);

/**
 * @route   GET /api/auth/profile
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/auth/profile', 
  authController.verifyToken, 
  authController.getProfile
);

/**
 * @route   PUT /api/auth/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/auth/profile', 
  authController.verifyToken, 
  authController.updateProfile
);

// ============================================
// Product Routes
// ============================================

/**
 * @route   GET /api/products
 * @desc    Get all products with optional filters
 * @access  Public
 * @query   category, minPrice, maxPrice, search, sort
 */
router.get('/products', productController.getAllProducts);

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 */
router.get('/products/:id', productController.getProductById);

/**
 * @route   GET /api/products/category/:category
 * @desc    Get products by category
 * @access  Public
 */
router.get('/products/category/:category', productController.getProductsByCategory);

/**
 * @route   POST /api/products
 * @desc    Create new product
 * @access  Private (Admin only)
 */
router.post('/products', 
  authController.verifyToken,
  authController.isAdmin,
  productController.createProduct
);

/**
 * @route   PUT /api/products/:id
 * @desc    Update product
 * @access  Private (Admin only)
 */
router.put('/products/:id', 
  authController.verifyToken,
  authController.isAdmin,
  productController.updateProduct
);

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product (soft delete)
 * @access  Private (Admin only)
 */
router.delete('/products/:id', 
  authController.verifyToken,
  authController.isAdmin,
  productController.deleteProduct
);

/**
 * @route   POST /api/products/:id/reviews
 * @desc    Add review to product
 * @access  Private
 */
router.post('/products/:id/reviews', 
  authController.verifyToken,
  productController.addReview
);

// ============================================
// API Info Route
// ============================================

/**
 * @route   GET /api
 * @desc    API information
 * @access  Public
 */
router.get('/', (req, res) => {
  res.json({
    name: 'E-commerce API',
    version: '1.0.0',
    description: 'RESTful API for e-commerce platform',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/profile',
        updateProfile: 'PUT /api/auth/profile'
      },
      products: {
        getAll: 'GET /api/products',
        getById: 'GET /api/products/:id',
        getByCategory: 'GET /api/products/category/:category',
        create: 'POST /api/products (Admin)',
        update: 'PUT /api/products/:id (Admin)',
        delete: 'DELETE /api/products/:id (Admin)',
        addReview: 'POST /api/products/:id/reviews'
      }
    }
  });
});

module.exports = router;

// Made with Bob
