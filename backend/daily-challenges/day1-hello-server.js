const express = require('express');
const app = express();
const PORT = 3001;

// Route 1: Welcome message
app.get('/', (req, res) => {
  res.send('Welcome to Community Hub API!');
});

// Route 2: About page
app.get('/about', (req, res) => {
  res.send('About: Community Hub is a platform for learning and sharing.');
});

// Route 3: Current time as JSON
app.get('/api/time', (req, res) => {
  res.json({
    currentTime: new Date().toISOString(),
    message: 'Current server time'
  });
});

app.listen(PORT, () => {
  console.log(`Day 1 Server running at http://localhost:${PORT}`);
});