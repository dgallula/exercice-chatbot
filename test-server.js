// Simple test script to verify the server works
import fetch from 'node-fetch';

const testChat = async () => {
  try {
    const response = await fetch('http://localhost:3000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: 'Bonjour, comment ça va?',
      }),
    });

    const data = await response.json();
    console.log('✅ Response:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

// Test health endpoint
const testHealth = async () => {
  try {
    const response = await fetch('http://localhost:3000/health');
    const data = await response.json();
    console.log('✅ Health check:', data);
  } catch (error) {
    console.error('❌ Server not running:', error.message);
  }
};

// Run tests
console.log('Testing server...\n');
testHealth().then(() => {
  setTimeout(() => testChat(), 1000);
});
