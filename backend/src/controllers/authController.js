const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};

// Basic XSS sanitize: strip < > from user input rendered back
const sanitize = (str) => String(str || '').replace(/[<>&"']/g, '');

const validateAuthInput = (username, email, password, isRegister) => {
  const errors = [];
  if (isRegister && (!username || !username.trim())) errors.push('Username is required');
  if (!email || !email.trim()) errors.push('Email is required');
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.push('Please enter a valid email');
  if (!password) errors.push('Password is required');
  else if (password.length < 6) errors.push('Password must be at least 6 characters');
  return errors;
};

const register = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    username = sanitize(username); email = sanitize(email);
    const errors = validateAuthInput(username, email, password, true);
    if (errors.length > 0) return res.status(400).json({ errors });
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) return res.status(400).json({ error: 'User with this email or username already exists' });
    const user = new User({ username, email, password });
    await user.save();
    const token = generateToken(user._id);
    res.status(201).json({ message: 'User registered successfully', token, user: { id: user._id, username: user.username, email: user.email } });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ errors: messages });
    }
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const errors = validateAuthInput(null, email, password, false);
    if (errors.length > 0) return res.status(400).json({ errors });
    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });
    const token = generateToken(user._id);
    res.json({ message: 'Login successful', token, user: { id: user._id, username: user.username, email: user.email } });
  } catch (error) { next(error); }
};

const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ id: user._id, username: user.username, email: user.email, role: user.role });
  } catch (error) { next(error); }
};
module.exports = { register, login, getMe };
