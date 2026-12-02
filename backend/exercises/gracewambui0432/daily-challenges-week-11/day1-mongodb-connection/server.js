require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

app.get('/api/test-db', async (req, res) => {
  try {
    const Test = mongoose.models.Test || mongoose.model('Test', new mongoose.Schema({
      message: String,
      createdAt: { type: Date, default: Date.now }
    }));
    await Test.create({ message: 'Day 1 - MongoDB works!' });
    const all = await Test.find().sort({ createdAt: -1 }).limit(3);
    res.json({ success: true, message: 'Write + Read OK - MongoDB Connected!', count: all.length, latest: all });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/', (req, res) => res.send('Day 1 - CommunityHub API - MongoDB Connected!'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log('MongoDB Connection Error:', err.message));
