const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3003;
app.use(express.json());

const logger = (req, res, next) => {
  const start = Date.now();
  const timestamp = new Date().toISOString();
  res.on('finish', () => {
    const responseTime = Date.now() - start;
    const logLine = `[${timestamp}] ${req.method} ${req.url} - ${res.statusCode} - ${responseTime}ms\n`;
    console.log(logLine.trim());
    fs.appendFileSync(path.join(__dirname, 'access.log'), logLine);
  });
  next();
};

app.use(logger);

app.get('/api/posts', (req, res) => {
  res.json([{ id: 1, title: "Hello Logger" }]);
});

app.get('/api/users', (req, res) => {
  res.json([{ id: 1, name: "Claire" }]);
});

app.post('/api/users', (req, res) => {
  res.status(201).json({ message: "User created", user: req.body });
});

app.listen(PORT, () => {
  console.log(`Day 4 server running on http://localhost:${PORT}`);
});
