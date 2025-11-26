/**
 * Create Admin User Script
 * Automatically creates an admin user
 */

import axios from 'axios';
import readline from 'readline';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

const API_URL = process.env.API_URL || 'http://localhost:5000/api';

async function createAdmin() {
  console.log('👤 Admin User Creation\n');
  console.log('Please provide admin user details:\n');

  try {
    const name = await question('Name: ');
    const email = await question('Email: ');
    const password = await question('Password (min 6 chars): ');

    if (!name || !email || !password) {
      console.log('\n❌ All fields are required!');
      rl.close();
      return;
    }

    if (password.length < 6) {
      console.log('\n❌ Password must be at least 6 characters!');
      rl.close();
      return;
    }

    console.log('\n🔄 Creating admin user...');

    const response = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
      role: 'admin'
    });

    if (response.data.success) {
      console.log('\n✅ Admin user created successfully!');
      console.log('\n📋 User Details:');
      console.log(`   Name: ${response.data.data.user.name}`);
      console.log(`   Email: ${response.data.data.user.email}`);
      console.log(`   Role: ${response.data.data.user.role}`);
      console.log(`\n🔑 Token: ${response.data.data.token}`);
      console.log('\n💡 Save this token to use for admin API calls!');
      console.log('   Example: curl -H "Authorization: Bearer <token>" http://localhost:5000/api/products');
    }
  } catch (error) {
    if (error.response) {
      console.log('\n❌ Error:', error.response.data.error || error.response.data.message);
      if (error.response.data.errors) {
        error.response.data.errors.forEach(err => {
          console.log(`   - ${err.field}: ${err.message}`);
        });
      }
    } else if (error.request) {
      console.log('\n❌ Cannot connect to server. Make sure the server is running on', API_URL);
      console.log('   Run: npm run dev');
    } else {
      console.log('\n❌ Error:', error.message);
    }
  } finally {
    rl.close();
  }
}

// Check if server is running first
axios.get(`${API_URL}/health`)
  .then(() => {
    createAdmin();
  })
  .catch(() => {
    console.log('❌ Server is not running!');
    console.log('   Please start the server first: npm run dev');
    console.log('   Then run this script again.');
    rl.close();
    process.exit(1);
  });

