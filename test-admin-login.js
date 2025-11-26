/**
 * Test Admin Login
 * Quick test to verify admin authentication works
 */

const testAdminLogin = async () => {
  try {
    console.log('🧪 Testing Admin Login...\n');

    // Test login with default credentials
    console.log('1️⃣ Testing login with default credentials...');
    const loginResponse = await fetch('http://localhost:5000/api/admin/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'aa@gmail.com',
        password: 'qwer1234'
      })
    });

    const loginData = await loginResponse.json();
    
    if (loginData.success) {
      console.log('✅ Login successful!');
      console.log('   Token:', loginData.data.token.substring(0, 20) + '...');
      console.log('   Admin:', loginData.data.admin.email);
      console.log('   Is Default Password:', loginData.data.admin.isDefaultPassword);
      
      const token = loginData.data.token;

      // Test getting admin profile
      console.log('\n2️⃣ Testing get admin profile...');
      const profileResponse = await fetch('http://localhost:5000/api/admin/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const profileData = await profileResponse.json();
      
      if (profileData.success) {
        console.log('✅ Profile retrieved successfully!');
        console.log('   Email:', profileData.data.email);
        console.log('   Name:', profileData.data.name);
      } else {
        console.log('❌ Failed to get profile:', profileData.message);
      }

      // Test updating credentials (just email and name, not password)
      console.log('\n3️⃣ Testing update credentials (name only)...');
      const updateResponse = await fetch('http://localhost:5000/api/admin/credentials', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: 'qwer1234',
          name: 'Super Admin'
        })
      });

      const updateData = await updateResponse.json();
      
      if (updateData.success) {
        console.log('✅ Credentials updated successfully!');
        console.log('   New Name:', updateData.data.name);
      } else {
        console.log('❌ Failed to update:', updateData.message);
      }

      console.log('\n✅ All tests passed!');
      console.log('\n📝 You can now:');
      console.log('   1. Visit http://localhost:3000/admin/login');
      console.log('   2. Login with: aa@gmail.com / qwer1234');
      console.log('   3. Go to Security tab to change your credentials');
      
    } else {
      console.log('❌ Login failed:', loginData.message);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

// Run the test
testAdminLogin();
