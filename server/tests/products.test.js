/**
 * Product API Tests
 * Integration tests for product endpoints
 */

import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load test environment
dotenv.config({ path: '.env.test' });

// Import app (you may need to export app from server.js)
// For now, we'll create a test setup

describe('Product API', () => {
  let app;
  let authToken;
  let testProductId;

  beforeAll(async () => {
    // Connect to test database
    const MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/spareparts_test';
    await mongoose.connect(MONGO_URI);
    
    // Import app after DB connection
    const serverModule = await import('../server.js');
    app = serverModule.default || serverModule.app;
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    // Create test admin user and get token
    // This would require auth setup
  });

  afterEach(async () => {
    // Clean up test data
    const Product = (await import('../models/Product.js')).default;
    await Product.deleteMany({});
  });

  describe('GET /api/products', () => {
    it('should get all products', async () => {
      const res = await request(app)
        .get('/api/products')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('should support pagination', async () => {
      const res = await request(app)
        .get('/api/products?page=1&limit=5')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.pagination).toBeDefined();
      expect(res.body.pagination.page).toBe(1);
      expect(res.body.pagination.limit).toBe(5);
    });

    it('should support search', async () => {
      const res = await request(app)
        .get('/api/products?search=test')
        .expect(200);

      expect(res.body.success).toBe(true);
    });
  });

  describe('POST /api/products', () => {
    it('should create a product with valid data', async () => {
      const productData = {
        name: 'Test Product',
        price: 100,
        category: 'Test Category'
      };

      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send(productData)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe(productData.name);
      testProductId = res.body.data._id;
    });

    it('should reject product without required fields', async () => {
      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${authToken}`)
        .send({})
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/products/:id', () => {
    it('should get a single product', async () => {
      if (!testProductId) {
        // Create a test product first
        const Product = (await import('../models/Product.js')).default;
        const product = await Product.create({
          name: 'Test Product',
          price: 100,
          category: 'Test'
        });
        testProductId = product._id;
      }

      const res = await request(app)
        .get(`/api/products/${testProductId}`)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data._id).toBe(testProductId.toString());
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/products/${fakeId}`)
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });
});


