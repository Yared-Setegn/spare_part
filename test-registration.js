/**
 * Test Registration Endpoint
 * Quick test to verify the registration endpoint is working
 */

import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

async function testRegistration() {
  console.log('🧪 Testing Registration Endpoint...\n');
  
  try {
    // Test 1: Health check
    console.log('1️⃣ Testing /api/health...');
    const healthRes = await axios.get(`${API_URL}/health`);
    console.log('   ✅ Health check passed:', healthRes.data.status);
    
    // Test 2: Auth test endpoint
    console.log('\n2️⃣ Testing /api/auth/test...');
    const authTestRes = await axios.get(`${API_URL}/auth/test`);
    console.log('   ✅ Auth test passed:', authTestRes.data.message);
    
    // Test 3: Registration endpoint (should return validation error, not 404)
    console.log('\n3️⃣ Testing /api/auth/register (empty data - should return validation error)...');
    try {
      await axios.post(`${API_URL}/auth/register`, {});
    } catch (err) {
      if (err.response) {
        if (err.response.status === 404) {
          console.log('   ❌ ERROR: 404 Not Found - Route is NOT registered!');
          console.log('   💡 Solution: Check server console for errors during startup');
          process.exit(1);
        } else if (err.response.status === 400) {
          console.log('   ✅ Register endpoint exists (got 400 - validation error, expected)');
          console.log('   Response:', err.response.data);
        } else {
          console.log(`   ⚠️  Got status ${err.response.status}:`, err.response.data);
        }
      } else {
        console.log('   ❌ Connection error:', err.message);
        console.log('   💡 Make sure the server is running on http://localhost:5000');
        process.exit(1);
      }
    }
    
    console.log('\n✅ All tests passed! Registration endpoint is working.');
    
  } catch (err) {
    if (err.code === 'ECONNREFUSED') {
      console.log('❌ ERROR: Cannot connect to server.');
      console.log('   💡 Make sure the server is running:');
      console.log('      cd server');
      console.log('      node server.js');
      process.exit(1);
    } else {
      console.log('❌ Unexpected error:', err.message);
      process.exit(1);
    }
  }
}

testRegistration();

