const Product = require('../models/Product');

/**
 * Get all products with optional filtering
 */
exports.getAllProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, sort } = req.query;

    // Build query
    let query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort
    let sortOption = {};
    if (sort === 'price_asc') sortOption.price = 1;
    else if (sort === 'price_desc') sortOption.price = -1;
    else if (sort === 'rating') sortOption['ratings.average'] = -1;
    else sortOption.createdAt = -1;

    const products = await Product.find(query).sort(sortOption);

    res.json({
      count: products.length,
      products
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch products',
      details: error.message 
    });
  }
};

/**
 * Get single product by ID
 */
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id)
      .populate('reviews.user', 'username');

    if (!product) {
      return res.status(404).json({ 
        error: 'Product not found' 
      });
    }

    res.json({ product });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch product',
      details: error.message 
    });
  }
};

/**
 * Create new product (Admin only)
 */
exports.createProduct = async (req, res) => {
  try {
    const productData = req.body;

    const product = new Product(productData);
    await product.save();

    res.status(201).json({
      message: 'Product created successfully',
      product
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to create product',
      details: error.message 
    });
  }
};

/**
 * Update product (Admin only)
 */
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ 
        error: 'Product not found' 
      });
    }

    res.json({
      message: 'Product updated successfully',
      product
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to update product',
      details: error.message 
    });
  }
};

/**
 * Delete product (Admin only)
 */
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Soft delete - just mark as inactive
    const product = await Product.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ 
        error: 'Product not found' 
      });
    }

    res.json({
      message: 'Product deleted successfully'
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to delete product',
      details: error.message 
    });
  }
};

/**
 * Add review to product
 */
exports.addReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;
    const userId = req.userId;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ 
        error: 'Product not found' 
      });
    }

    // Check if user already reviewed
    const existingReview = product.reviews.find(
      review => review.user.toString() === userId
    );

    if (existingReview) {
      return res.status(400).json({ 
        error: 'You have already reviewed this product' 
      });
    }

    // Add review
    product.reviews.push({
      user: userId,
      rating,
      comment
    });

    // Update average rating
    const totalRating = product.reviews.reduce((sum, review) => sum + review.rating, 0);
    product.ratings.average = totalRating / product.reviews.length;
    product.ratings.count = product.reviews.length;

    await product.save();

    res.status(201).json({
      message: 'Review added successfully',
      product
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to add review',
      details: error.message 
    });
  }
};

/**
 * Get products by category
 */
exports.getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const products = await Product.findByCategory(category);

    res.json({
      category,
      count: products.length,
      products
    });

  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to fetch products by category',
      details: error.message 
    });
  }
};

// Made with Bob
