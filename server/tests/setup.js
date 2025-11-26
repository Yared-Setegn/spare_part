/**
 * Test Setup
 * Configuration for Jest tests
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.test' });

// Setup before all tests
beforeAll(async () => {
  const MONGO_URI = process.env.MONGO_URI_TEST || 'mongodb://127.0.0.1:27017/spareparts_test';
  await mongoose.connect(MONGO_URI);
});

// Cleanup after all tests
afterAll(async () => {
  await mongoose.connection.close();
});

// Cleanup after each test
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});


