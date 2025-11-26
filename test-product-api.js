/**
 * Test Product API
 * Quick test to check if product creation works
 */

async function testProductAPI() {
  try {
    console.log('🧪 Testing Product API...\n');

    // Test 1: Get all products
    console.log('1️⃣ Testing GET /api/products');
    const getResponse = await fetch('http://localhost:5001/api/products');
    const getResult = await getResponse.json();
    console.log('✅ GET Products:', getResult.success ? 'Success' : 'Failed');
    console.log('   Products count:', getResult.data?.length || 0);
    console.log('');

    // Test 2: Create a product without image
    console.log('2️⃣ Testing POST /api/products (without image)');
    const createResponse = await fetch('http://localhost:5001/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test Product',
        price: 99.99,
        category: 'Test Category'
      })
    });
    
    const createResult = await createResponse.json();
    console.log('Status:', createResponse.status);
    console.log('Response:', JSON.stringify(createResult, null, 2));
    
    if (createResult.success) {
      console.log('✅ Product created successfully!');
      console.log('   Product ID:', createResult.data._id);
    } else {
      console.log('❌ Failed to create product');
      console.log('   Error:', createResult.message || createResult.error);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('   Stack:', error.stack);
  }
}

testProductAPI();
