/**
 * Quick test script to verify server routes
 */

import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

async function testServer() {
  console.log('Testing server connection...\n');
  
  try {
    // Test health endpoint
    console.log('1. Testing /api/health...');
    const healthRes = await axios.get(`${API_URL}/health`);
    console.log('✅ Health check:', healthRes.data);
    
    // Test auth test endpoint
    console.log('\n2. Testing /api/auth/test...');
    const authTestRes = await axios.get(`${API_URL}/auth/test`);
    console.log('✅ Auth test:', authTestRes.data);
    
    // Test register endpoint (should fail with validation, not 404)
    console.log('\n3. Testing /api/auth/register (should return validation error, not 404)...');
    try {
      const registerRes = await axios.post(`${API_URL}/auth/register`, {});
      console.log('Response:', registerRes.data);
    } catch (err) {
      if (err.response) {
        if (err.response.status === 404) {
          console.log('❌ ERROR: 404 Not Found - Route not registered!');
        } else {
          console.log(`✅ Register endpoint exists (got ${err.response.status} - expected validation error)`);
          console.log('Response:', err.response.data);
        }
      } else {
        console.log('❌ Connection error:', err.message);
      }
    }
    
  } catch (err) {
    if (err.code === 'ECONNREFUSED') {
      console.log('❌ ERROR: Cannot connect to server. Is it running on http://localhost:5000?');
      console.log('   Start the server with: cd server && node server.js');
    } else {
      console.log('❌ Error:', err.message);
    }
  }
}

testServer();

