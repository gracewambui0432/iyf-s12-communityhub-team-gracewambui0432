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
const PORT = process.env.PORT || 5005;

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(400).json({ success: false, message: 'User already exists' });
  const user = await User.create({ name, email, password, role: role || 'user' });
  const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'day2secret', { expiresIn: '7d' });
  res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'day2secret', { expiresIn: '7d' });
  res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});
app.post('/api/posts', auth, async (req, res) => {
  const post = await Post.create({ title: req.body.title, content: req.body.content, author: req.user.id });
  res.status(201).json({ success: true, post });
});
app.put('/api/posts/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: 'Post not found' });
    const isOwner = post.author.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized - you can only edit your own posts' });
    }
    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    await post.save();
    res.json({ success: true, message: 'Post updated', post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
app.get('/', (req, res) => res.send('Day 5 - Authorization API'));
mongoose.connect(process.env.MONGODB_URI)
  .then(() => { console.log('MongoDB Connected'); app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); })
  .catch((err) => console.log('MongoDB Connection Error:', err.message));
