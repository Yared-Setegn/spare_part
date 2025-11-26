import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/spareparts';

async function run() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB at', MONGO_URI);

    const count = await Product.countDocuments();
    console.log('Product count:', count);

    if (count > 0) {
      const samples = await Product.find().limit(5).lean();
      console.log('Sample products (up to 5):');
      samples.forEach((p, i) => {
        console.log(`${i + 1}. _id=${p._id} name=${p.name} price=${p.price} imageUrl=${p.imageUrl}`);
      });
    } else {
      console.log('No products found in the Product collection. You can run the seed script to add sample products: `node seedProducts.js`');
    }
  } catch (err) {
    console.error('Error checking products:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
