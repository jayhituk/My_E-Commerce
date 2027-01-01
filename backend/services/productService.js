const Product = require('../models/productsModel');

// 1. Naya product create karna
const createProduct = async (productData) => {
  const product = new Product(productData);
  return await product.save();
};

// 2. Saare products fetch karna (Filters + Search + Pagination)
const getAllProducts = async (queryParams) => {
  const {
    search,
    category,
    occasion,
    recipient,
    minPrice,
    maxPrice,
    isCustomizable,
    isFeatured,
    sort = '-createdAt', // default: newest first
    page = 1,
    limit = 12,
  } = queryParams;

  const filter = { isActive: true };

  if (search) {
    filter.$text = { $search: search };
  }
  if (category) {
    filter.category = category;
  }
  if (occasion) {
    filter.occasions = occasion;
  }
  if (recipient) {
    filter.recipients = recipient;
  }
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (isCustomizable !== undefined) {
    filter.isCustomizable = isCustomizable === 'true';
  }
  if (isFeatured !== undefined) {
    filter.isFeatured = isFeatured === 'true';
  }

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Number(limit));
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name') // Category model bana ho toh
      .sort(sort)
      .skip(skip)
      .limit(limitNum),
    Product.countDocuments(filter),
  ]);

  return {
    products,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  };
};

// 3. Single product by ID
const getProductById = async (id) => {
  return await Product.findById(id).populate('category', 'name');
};

// 4. Product update karna
const updateProduct = async (id, updateData) => {
  return await Product.findByIdAndUpdate(id, updateData, {
    returnDocument: "after",
    runValidators: true,
  });
};

// 5. Product delete karna (Soft delete: isActive = false)
const deleteProduct = async (id) => {
  return await Product.findByIdAndUpdate(
    id,
    { isActive: false },
    { returnDocument: "after" }
  );
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
