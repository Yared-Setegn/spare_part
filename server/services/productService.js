/**
 * Product Service
 * Business logic for product operations
 */

import Product from '../models/Product.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class ProductService {
  /**
   * Get all products with optional filters
   */
  async getAllProducts(filters = {}) {
    const { search, category, minPrice, maxPrice, page = 1, limit = 10 } = filters;
    
    const query = {};
    
    // Text search
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Category filter
    if (category) {
      query.category = category;
    }
    
    // Price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    const skip = (page - 1) * limit;
    
    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    
    const total = await Product.countDocuments(query);
    
    return {
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  /**
   * Get product by ID
   */
  async getProductById(id) {
    const product = await Product.findById(id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  /**
   * Create new product
   */
  async createProduct(productData, imageFile) {
    const { name, price, category } = productData;
    
    let imageUrl = '';
    if (imageFile) {
      imageUrl = `/uploads/${imageFile.filename}`;
    }
    
    const product = new Product({
      name,
      price: Number(price),
      category,
      imageUrl
    });
    
    return await product.save();
  }

  /**
   * Update product
   */
  async updateProduct(id, productData, imageFile) {
    const product = await this.getProductById(id);
    
    const { name, price, category } = productData;
    const updateData = { name, price: Number(price), category };
    
    // Handle image update
    if (imageFile) {
      // Delete old image if exists
      if (product.imageUrl) {
        const oldImagePath = path.join(__dirname, '..', product.imageUrl.replace(/^\//, ''));
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      updateData.imageUrl = `/uploads/${imageFile.filename}`;
    }
    
    const updated = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });
    
    return updated;
  }

  /**
   * Delete product
   */
  async deleteProduct(id) {
    const product = await this.getProductById(id);
    
    // Delete associated image
    if (product.imageUrl) {
      const imagePath = path.join(__dirname, '..', product.imageUrl.replace(/^\//, ''));
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    
    await Product.findByIdAndDelete(id);
    return { message: 'Product deleted successfully' };
  }

  /**
   * Get all categories
   */
  async getCategories() {
    const categories = await Product.distinct('category');
    return categories.sort();
  }
}

export default new ProductService();


