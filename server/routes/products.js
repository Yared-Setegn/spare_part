/**
 * Product Routes
 * API endpoints for product operations
 */

import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories
} from '../controllers/productController.js';
import { protect, authorize } from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { createProductSchema, updateProductSchema, getProductSchema } from '../validators/productValidator.js';
import upload from '../utils/multerConfig.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', validate(getProductSchema), getProduct);

// Protected admin routes (auth and validation temporarily disabled for development)
router.post('/', upload.single('image'), createProduct);
router.put('/:id', upload.single('image'), updateProduct);
router.delete('/:id', deleteProduct);

export default router;
