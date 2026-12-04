const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const routes = require('./routes');
const { logger, addRequestTime } = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

const frontendPath = path.join(__dirname, '../../frontend/dist');
const frontendExists = fs.existsSync(path.join(frontendPath, 'index.html'));

if (frontendExists) {
  app.use(express.static(frontendPath));
  app.use(express.static('public'));
}

app.use(cors({ origin: true, credentials: true }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(addRequestTime);

app.use('/api', routes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: req.requestTime });
});

app.get('/', (req, res) => {
  res.json({ message: 'CommunityHub API is running!', status: 'OK', endpoints: ['/api/posts', '/api/users', '/api/auth', '/api/health'] });
});

if (frontendExists) {
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

app.use('/api', (req, res) => {
  res.status(404).json({ error: { message: 'Route not found', status: 404 } });
});

app.use(errorHandler);

module.exports = app;
