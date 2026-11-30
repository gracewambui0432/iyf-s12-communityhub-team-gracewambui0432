const express = require('express');
const { logger, addRequestTime, requireAuth } = require('./middleware/logger');
const ApiError = require('./middleware/ApiError');
const asyncHandler = require('./middleware/asyncHandler');
const errorHandler = require('./middleware/errorHandler');
const validatePost = require('./middleware/validatePost');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(logger);
app.use(addRequestTime);
app.get('/api/time', (req, res) => { res.json({ requestTime: req.requestTime }); });
app.get('/api/protected', requireAuth, (req, res) => { res.json({ message: 'This is protected data' }); });
app.use('/api/admin', requireAuth);
app.get('/', (req, res) => res.send('Welcome to CommunityHub API'));
app.get('/api/error-test', (req, res, next) => {
  try { throw new ApiError('Something went wrong', 500); } catch (error) { next(error); }
});
const fetchUsers = async () => { return [{ id: 1, name: 'Claire' }]; };
app.get('/api/users', asyncHandler(async (req, res) => {
  const users = await fetchUsers();
  res.json(users);
}));
app.post('/api/posts', validatePost, (req, res) => {
  res.status(201).json({ message: 'Post created', post: req.body });
});
app.use(errorHandler);
module.exports = app;
