require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Post = require('./models/Post');
const auth = require('./middleware/auth');

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5004;

// Login helper to get token for testing
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user._id, email: user.email, role: user.role || 'user' }, process.env.JWT_SECRET || 'day2secret', { expiresIn: '7d' });
  res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email } });
});

// Day 4: GET /api/users/me
app.get('/api/users/me', auth, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, user });
});

// Day 4: PUT /api/users/me
app.put('/api/users/me', auth, async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, { name, email }, { new: true, runValidators: true }).select('-password');
  res.json({ success: true, message: 'Profile updated', user });
});

// Day 4: GET /api/users/:id/posts
app.get('/api/users/:id/posts', auth, async (req, res) => {
  const posts = await Post.find({ author: req.params.id }).populate('author', 'name email');
  res.json({ success: true, count: posts.length, posts });
});

app.get('/', (req, res) => res.send('Day 4 - User Profile API'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => { console.log('MongoDB Connected'); app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); })
  .catch((err) => console.log('MongoDB Connection Error:', err.message));
