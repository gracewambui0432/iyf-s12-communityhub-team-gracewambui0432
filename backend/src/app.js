const express = require('express');
const cors = require('cors');
const { logger, addRequestTime, requireAuth } = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const routes = require('./routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(logger);
app.use(addRequestTime);

app.get('/api/time', (req, res) => {
    res.json({ requestTime: req.requestTime });
});

app.get('/api/protected', requireAuth, (req, res) => {
    res.json({ message: 'This is protected data' });
});

app.use('/api/admin', requireAuth);

app.get('/', (req, res) => res.send('Welcome to CommunityHub API'));

app.use('/api', routes);

app.use(errorHandler);

module.exports = app;