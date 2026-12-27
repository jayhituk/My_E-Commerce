const productService = require('../services/productService');
const uploadToCloudinary = require('../utils/uploadToCloudinary');
const Product = require('../models/productsModel.js') ;
const cloudinary = require('../config/cloudinary.js')

// Helper: form-data me string aaye toh JSON parse karo
const parseJSONField = (field) => {
  if (typeof field === 'string') {
    try {
      return JSON.parse(field);
    } catch {
      return field;
    }
  }
  return field;
};

// Helper: req.files ko Cloudinary par upload karo
const uploadMediaFiles = async (files) => {
  const images = [];
  const videos = [];

  if (files?.images?.length) {
    const uploadedImages = await Promise.all(
      files.images.map((file) => uploadToCloudinary(file.buffer, 'gift_store/images'))
    );
    uploadedImages.forEach((result) => {
      images.push({
        url: result.secure_url,
        alt: result.original_filename || '',
      });
    });
  }

  if (files?.videos?.length) {
    const uploadedVideos = await Promise.all(
      files.videos.map((file) => uploadToCloudinary(file.buffer, 'gift_store/videos'))
    );
    uploadedVideos.forEach((result) => {
      videos.push({
        url: result.secure_url,
        thumbnail: '', // Chahein toh Cloudinary video thumbnail URL laga sakte hain
        title: result.original_filename || '',
        duration: result.duration || 0,
      });
    });
  }

  return { images, videos };
};

// POST /api/products
const createProduct = async (req, res) => {
  try {
    const { images, videos } = await uploadMediaFiles(req.files);

    const productData = {
      ...req.body,
      occasions: parseJSONField(req.body.occasions),
      recipients: parseJSONField(req.body.recipients),
      tags: parseJSONField(req.body.tags),
      customizationOptions: parseJSONField(req.body.customizationOptions),
      giftOptions: parseJSONField(req.body.giftOptions),
      variants: parseJSONField(req.body.variants),
      images,
      videos,
    };

    const product = await productService.createProduct(productData);
    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/products
const getAllProducts = async (req, res) => {
  try {
    const result = await productService.getAllProducts(req.query);
    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: 'Invalid product ID or server error',
    });
  }
};

// PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };

    // Agar form-data me nested fields aayi hain toh parse karo
    ['occasions', 'recipients', 'tags', 'customizationOptions', 'giftOptions', 'variants'].forEach(
      (key) => {
        if (updateData[key] !== undefined) {
          updateData[key] = parseJSONField(updateData[key]);
        }
      }
    );

    // Sirf tabhi images/videos update karo jab nayi files upload ki gayi hon
    if (req.files?.images?.length || req.files?.videos?.length) {
      const { images, videos } = await uploadMediaFiles(req.files);
      if (images.length) updateData.images = images;
      if (videos.length) updateData.videos = videos;
    }

    const product = await productService.updateProduct(req.params.id, updateData);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// URL se public_id nikalne ke liye (agar DB me public_id alag se saved nahi hai)
const getPublicIdFromUrl = (url) => {
  if (!url || typeof url !== 'string') return null;
  if (!url.includes('cloudinary.com')) return null;
  const parts = url.split('/upload/');
  if (parts.length < 2) return null;
  const withoutVersion = parts[1].replace(/^v\d+\//, '');
  return withoutVersion.replace(/\.[^/.]+$/, '');
};

 const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // 1. Delete images from Cloudinary
    if (Array.isArray(product.images) && product.images.length > 0) {
      for (const img of product.images) {
        const publicId =
          typeof img === 'object'
            ? img?.public_id || getPublicIdFromUrl(img?.url)
            : getPublicIdFromUrl(img);

        if (publicId) {
          await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
        }
      }
    }

    // 2. Delete video from Cloudinary (agar video field hai)
    if (product.video) {
      const videoPublicId =
        typeof product.video === 'object'
          ? product.video?.public_id || getPublicIdFromUrl(product.video?.url)
          : getPublicIdFromUrl(product.video);

      if (videoPublicId) {
        await cloudinary.uploader.destroy(videoPublicId, { resource_type: 'video' });
      }
    }

    // 3. Delete product document from MongoDB
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Product and media deleted successfully' });
  } catch (err) {
    console.error('Delete product error:', err);
    res.status(500).json({ message: 'Failed to delete product' });
  }
};


module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getPublicIdFromUrl
};
