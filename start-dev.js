const { spawn } = require('child_process');
const path = require('path');

console.log('Starting Todo App development server...');
console.log('This will start both the frontend and backend servers.');

// Start the mock backend server
console.log('\nStarting mock backend server on http://127.0.0.1:8000');
const backend = spawn('node', ['mock-backend.js'], {
  cwd: __dirname,
  stdio: 'inherit'
});

// Wait a bit for the backend to start, then start the frontend
setTimeout(() => {
  console.log('\nStarting Next.js frontend development server on http://localhost:3000');
  const frontend = spawn('npx', ['next', 'dev'], {
    cwd: path.join(__dirname, 'frontend'),
    stdio: 'inherit'
  });

  frontend.on('error', (err) => {
    console.log('Failed to start frontend:', err.message);
    console.log('Make sure you have run `npm install` in the frontend directory');
  });

  frontend.on('close', (code) => {
    console.log(`Frontend process exited with code ${code}`);
    process.exit(code);
  });
}, 2000); // Wait 2 seconds for backend to start

backend.on('error', (err) => {
  console.log('Failed to start backend:', err.message);
});

backend.on('close', (code) => {
  console.log(`Backend process exited with code ${code}`);
  process.exit(code);
});