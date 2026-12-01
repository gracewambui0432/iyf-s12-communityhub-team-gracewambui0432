const express = require('express');
const app = express();
const PORT = 3000;

// / - Welcome message
app.get('/', (req, res) => {
  res.send('<h1>Welcome to my server! 👋</h1><p>Go to /about or /api/time</p>');
});

// /about - About page
app.get('/about', (req, res) => {
  res.send('<h1>About Me</h1><p>Hi, I am Claire. I am learning Node.js and Express!</p>');
});

// /api/time - Returns current time as JSON
app.get('/api/time', (req, res) => {
  res.json({
    time: new Date().toLocaleString(),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Day 1 server running on http://localhost:${PORT}`);
});
