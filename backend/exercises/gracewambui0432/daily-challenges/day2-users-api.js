const express = require('express');
const app = express();
const PORT = 3002;

app.use(express.json());

let users = [
  { id: 1, name: 'Grace', email: 'gracewambui0432@gmail.com' },
  { id: 2, name: 'Claire', email: 'gakuruclaire39@gmail.com' }
];

// GET all users
app.get('/api/users', (req, res) => {
  res.json({ total: users.length, data: users });
});

// GET single user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});

// POST create user + validation
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ message: 'Name is required' });
  }

  if (!email || !email.includes('@') || !email.includes('.')) {
    return res.status(400).json({ message: 'Valid email is required' });
  }

  const newUser = {
    id: users.length + 1,
    name: name.trim(),
    email: email.trim()
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Day 2 Server running at http://localhost:${PORT}`);
});