const express = require('express');
const app = express();
const PORT = 3001;
app.use(express.json());

let users = [
  { id: 1, name: "Claire", email: "gakuruclaire39@gmail.com" },
  { id: 2, name: "Grace", email: "gracewambui0432@gmail.com" }
];
let nextId = 3;

// GET /api/users - List all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// GET /api/users/:id - Get single user
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// POST /api/users - Create user
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;

  // Validation for name and email
  if (!name || name.trim() === "") {
    return res.status(400).json({ error: "Name is required" });
  }
  if (!email || !email.includes("@") || !email.includes(".")) {
    return res.status(400).json({ error: "Valid email is required" });
  }

  const newUser = { id: nextId++, name: name.trim(), email: email.trim() };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Day 2 server running on http://localhost:${PORT}`);
});
