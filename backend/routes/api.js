import express from 'express';

const router = express.Router();

// Sample routes
router.get('/', (req, res) => {
  res.json({
    message: 'API is working!',
    version: '1.0.0',
    endpoints: [
      'GET /api/users',
      'POST /api/users',
      'GET /api/users/:id'
    ]
  });
});

// Users routes
router.get('/users', (req, res) => {
  // Sample users data
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ];
  
  res.json({
    success: true,
    data: users,
    count: users.length
  });
});

router.get('/users/:id', (req, res) => {
  const { id } = req.params;
  
  // Sample user lookup
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
  ];
  
  const user = users.find(u => u.id === parseInt(id));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

router.post('/users', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
  }
  
  // Sample user creation
  const newUser = {
    id: Date.now(),
    name,
    email,
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser
  });
});

export default router;