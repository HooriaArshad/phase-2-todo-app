const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory storage for tasks and users (this will reset when the server restarts)
let tasks = [
  { id: 1, title: 'Sample Task', completed: false, created_at: new Date().toISOString() },
  { id: 2, title: 'Another Sample Task', completed: true, created_at: new Date().toISOString() }
];
let nextId = 3;

// In-memory storage for users
let users = [
  { id: 1, email: 'user@example.com', password: 'password', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
];
let nextUserId = 2;

// Handle Chrome DevTools probe to address the CSP error (must be before catch-all routes)
app.get('/.well-known/appspecific/com.chrome.devtools.json', (req, res) => {
  res.status(204).send(); // No content instead of 404 to prevent error
});

// Add Content Security Policy header to handle the CSP violation
app.use((req, res, next) => {
  // Set CSP header to allow connections needed for development
  res.setHeader('Content-Security-Policy', "default-src 'self' 'unsafe-inline' 'unsafe-eval'; connect-src 'self' http://127.0.0.1:8000; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;");
  next();
});

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, 'frontend')));

// Get all tasks
app.get('/api/tasks', (req, res) => {
  const { status_filter, sort } = req.query;

  let filteredTasks = tasks;

  // Filter by status if provided
  if (status_filter === 'completed') {
    filteredTasks = tasks.filter(task => task.completed);
  } else if (status_filter === 'active') {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  // Sort if provided
  if (sort === 'created') {
    filteredTasks = filteredTasks.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  res.json(filteredTasks);
});

// Create a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTask = {
    id: nextId++,
    title,
    completed: false,
    created_at: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update a task
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title !== undefined ? title : tasks[taskIndex].title,
    completed: completed !== undefined ? completed : tasks[taskIndex].completed
  };

  res.json(tasks[taskIndex]);
});

// Update task completion status
app.patch('/api/tasks/:id/complete', (req, res) => {
  const id = parseInt(req.params.id);
  const { completed } = req.body;

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    completed
  };

  res.json(tasks[taskIndex]);
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks = tasks.filter(task => task.id !== id);
  res.status(204).send();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Root API endpoint
app.get('/api/', (req, res) => {
  res.json({ message: 'Todo API Mock Server' });
});

// Authentication endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  // Find user by email
  const user = users.find(u => u.email === email);

  if (!user || user.password !== password) {
    return res.status(401).json({ detail: 'Invalid email or password' });
  }

  // Create a simple token (in a real app, use proper JWT)
  const token = `token_${user.id}_${Date.now()}`;

  res.json({
    user: {
      id: user.id,
      email: user.email,
      created_at: user.created_at,
      updated_at: user.updated_at
    },
    token
  });
});

app.post('/api/auth/register', (req, res) => {
  const { email, password } = req.body;

  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ detail: 'User with this email already exists' });
  }

  // Create new user
  const newUser = {
    id: nextUserId++,
    email,
    password, // In a real app, hash the password
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  users.push(newUser);

  // Create a simple token (in a real app, use proper JWT)
  const token = `token_${newUser.id}_${Date.now()}`;

  res.status(201).json({
    user: {
      id: newUser.id,
      email: newUser.email,
      created_at: newUser.created_at,
      updated_at: newUser.updated_at
    },
    token
  });
});

// Root endpoint - serve the main HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Catch-all route for SPA - serve index.html for all non-API routes to support client-side routing
// This must be defined AFTER all specific routes
app.get(/^(?!\/api).*$/, (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Listen on port 8000
app.listen(8000, '127.0.0.1', () => {
  console.log('Mock Todo API server running on http://127.0.0.1:8000');
  console.log('API available at http://127.0.0.1:8000/api/');
});