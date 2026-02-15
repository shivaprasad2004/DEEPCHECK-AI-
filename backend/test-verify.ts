import axios from 'axios';

async function testVerification() {
  const email = 'testuser@example.com';
  const code = '847574';
  const password = 'testpassword123';
  const name = 'Test User';
  
  console.log(`Step 3: Verifying OTP and registering for ${email}...`);
  try {
    const res = await axios.post('http://localhost:3000/auth/register', {
      email, code, password, name
    });
    console.log('Registration successful:', res.data);
    
    console.log('Step 4: Attempting login...');
    const loginRes = await axios.post('http://localhost:3000/auth/login', {
      email, password
    });
    console.log('Login successful:', loginRes.data);
  } catch (err) {
    console.error('Action failed:', err.response?.data || err.message);
  }
}

testVerification();
