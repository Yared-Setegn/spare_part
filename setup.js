/**
 * Automated Setup Script
 * Helps set up the project automatically
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Starting automated setup...\n');

// Step 1: Check if .env exists
const envPath = path.join(__dirname, 'server', '.env');
if (!fs.existsSync(envPath)) {
  console.log('✅ Creating server/.env file...');
  const envContent = `# MongoDB Configuration
MONGO_URI=mongodb://127.0.0.1:27017/spareparts

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=spare_parts_super_secret_jwt_key_change_in_production_2024
JWT_REFRESH_SECRET=spare_parts_super_secret_refresh_key_change_in_production_2024
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# CORS Configuration
CLIENT_URL=http://localhost:3000

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ server/.env created successfully!\n');
} else {
  console.log('ℹ️  server/.env already exists, skipping...\n');
}

// Step 2: Install dependencies
console.log('📦 Installing dependencies...\n');
try {
  console.log('Installing root dependencies...');
  execSync('npm install', { stdio: 'inherit', cwd: __dirname });
  
  console.log('\nInstalling server dependencies...');
  execSync('npm install', { stdio: 'inherit', cwd: path.join(__dirname, 'server') });
  
  console.log('\nInstalling client dependencies...');
  execSync('npm install', { stdio: 'inherit', cwd: path.join(__dirname, 'client') });
  
  console.log('\n✅ All dependencies installed successfully!\n');
} catch (error) {
  console.error('❌ Error installing dependencies:', error.message);
  process.exit(1);
}

// Step 3: Create uploads directory
const uploadsPath = path.join(__dirname, 'server', 'uploads');
if (!fs.existsSync(uploadsPath)) {
  console.log('📁 Creating uploads directory...');
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log('✅ Uploads directory created!\n');
}

// Step 4: Check MongoDB connection (optional)
console.log('🔍 Setup complete!\n');
console.log('📝 Next steps:');
console.log('   1. Ensure MongoDB is running (mongod) or update MONGO_URI in server/.env');
console.log('   2. Run: npm run dev');
console.log('   3. Create admin user via API (see README.md)');
console.log('\n✨ Ready to go!');

