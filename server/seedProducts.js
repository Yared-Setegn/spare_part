import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/spareparts';

const sampleProducts = [
  {
    name: 'Brake Pad Set',
    price: 49.99,
    category: 'Brakes',
    description: 'High quality brake pads for safe stopping.',
    stock: 25,
    imageUrl: '/uploads/image-1763840517606.jpg'
  },
  {
    name: 'Air Filter',
    price: 19.99,
    category: 'Filters',
    description: 'Long-life engine air filter.',
    stock: 50,
    imageUrl: '/uploads/image-1763840489953.jpg'
  },
  {
    name: 'Spark Plug',
    price: 9.99,
    category: 'Ignition',
    description: 'Reliable spark plug for smooth operation.',
    stock: 100,
    imageUrl: '/uploads/image-1763840466530.jpg'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB at', MONGO_URI);

    const existing = await Product.countDocuments();
    if (existing > 0) {
      console.log(`Database already has ${existing} product(s). Aborting seed.`);
      await mongoose.disconnect();
      process.exit(0);
    }

    const created = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${created.length} sample products.`);
    created.forEach((p) => console.log(` - ${p.name} (_id: ${p._id})`));
  } catch (err) {
    console.error('Error seeding products:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
