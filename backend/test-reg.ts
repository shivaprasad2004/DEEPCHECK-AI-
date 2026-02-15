import axios from 'axios';

async function testRegistration() {
  const email = 'testuser@example.com';
  console.log(`Step 1: Requesting OTP for ${email}...`);
  try {
    const res1 = await axios.post('http://localhost:3000/auth/send-otp', { email });
    console.log('OTP requested:', res1.data);
    
    // In dev mode, we check the database for the OTP since we can't see the email
    // I'll wait a bit for the DB to update
    console.log('Waiting for OTP to be created in DB...');
    await new Promise(r => setTimeout(r, 2000));
    
    console.log('Step 2: You should manually run npx ts-node list-users.ts to get the code.');
  } catch (err) {
    console.error('Registration step 1 failed:', err.response?.data || err.message);
  }
}

testRegistration();
