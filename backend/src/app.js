const express = require('express');
const cors = require('cors');
const path = require('path');

const routes = require('./routes');
const { logger, addRequestTime } = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// 1. SERVE FRONTEND KWANZA - kabla ya CORS
const frontendPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));
app.use(express.static('public'));

// 2. CORS - na fix ya !origin
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://localhost:5000',
].filter(Boolean);

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
app.use(addRequestTime);

// 3. API ROUTES
app.use('/api', routes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: req.requestTime });
});

// 4. SPA FALLBACK - MWISHO
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: { message: 'Route not found', status: 404 } });
});

app.use(errorHandler);

module.exports = app;