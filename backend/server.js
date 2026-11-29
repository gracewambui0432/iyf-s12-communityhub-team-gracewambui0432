const express = require('express');
const app = express();
const PORT = 3000;

// --- 19.2 routes ---
app.get('/', (req, res) => {
    res.send('Home page');
});

app.get('/about', (req, res) => {
    res.send('About page');
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

// --- 19.3 Exercise 1: Response Methods ---
app.get('/text', (req, res) => {
    res.send('Plain text response');
});

app.get('/json', (req, res) => {
    res.json({ message: 'JSON response', success: true });
});

app.get('/error', (req, res) => {
    res.status(400).json({ error: 'Bad request' });
});

app.get('/old-page', (req, res) => {
    res.redirect('/new-page');
});

app.get('/new-page', (req, res) => {
    res.send('This is the new page');
});

// --- 19.3 Exercise 2: Route Parameters ---
app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.json({ message: `Getting user ${userId}` });
});

app.get('/posts/:postId/comments/:commentId', (req, res) => {
    const { postId, commentId } = req.params;
    res.json({ postId, commentId });
});

// --- 19.3 Exercise 3: Query Strings ---
app.get('/search', (req, res) => {
    const { q, limit = 10, page = 1 } = req.query;
    res.json({
        query: q,
        limit: parseInt(limit),
        page: parseInt(page)
    });
});

app.get('/posts', (req, res) => {
    const { category, sort = 'newest' } = req.query;
    res.json({
        message: 'Getting posts',
        filters: { category, sort }
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});