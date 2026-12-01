const express = require('express');
const app = express();
const PORT = 3005;
app.use(express.json());

let posts = [
  { id: 1, title: "Learning Node.js Basics", author: "john", date: "2026-11-20" },
  { id: 2, title: "Express Routing Guide", author: "claire", date: "2026-11-25" },
  { id: 3, title: "Node vs Python", author: "john", date: "2026-11-28" },
  { id: 4, title: "REST API Design", author: "grace", date: "2026-11-29" },
  { id: 5, title: "Node Middleware Explained", author: "claire", date: "2026-11-30" },
  { id: 6, title: "JavaScript Tips", author: "john", date: "2026-12-01" }
];

// --- COMMENTS STORAGE ---
// comments[postId] = array of comments
let comments = {
  1: [
    { id: 1, postId: 1, author: "claire", text: "Great intro!", date: "2026-12-01" },
    { id: 2, postId: 1, author: "grace", text: "Very helpful, thanks!", date: "2026-12-01" }
  ],
  2: [
    { id: 3, postId: 2, author: "john", text: "Nice guide", date: "2026-12-01" }
  ]
};
let nextCommentId = 4;

// --- DAY 3: GET /api/posts (keep it) ---
app.get('/api/posts', (req, res) => {
  let result = [...posts];
  const { author, search, page = 1, limit = 10, sort } = req.query;
  if (author) result = result.filter(p => p.author.toLowerCase() === author.toLowerCase());
  if (search) result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  if (sort === 'newest') result.sort((a, b) => new Date(b.date) - new Date(a.date));
  else if (sort === 'oldest') result.sort((a, b) => new Date(a.date) - new Date(b.date));
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const paginated = result.slice((pageNum - 1) * limitNum, pageNum * limitNum);
  res.json({ total: result.length, page: pageNum, limit: limitNum, totalPages: Math.ceil(result.length / limitNum), data: paginated });
});

// --- DAY 5: COMMENTS ---

// 1. GET /api/posts/:id/comments - Get post comments
app.get('/api/posts/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments[postId] || []);
});

// 2. POST /api/posts/:id/comments - Add comment
app.post('/api/posts/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const { author, text } = req.body;
  if (!author || !text) return res.status(400).json({ error: "author and text are required" });

  const newComment = {
    id: nextCommentId++,
    postId,
    author,
    text,
    date: new Date().toISOString().split('T')[0]
  };
  if (!comments[postId]) comments[postId] = [];
  comments[postId].push(newComment);
  res.status(201).json(newComment);
});

// 3. DELETE /api/posts/:id/comments/:commentId - Delete comment
app.delete('/api/posts/:id/comments/:commentId', (req, res) => {
  const postId = parseInt(req.params.id);
  const commentId = parseInt(req.params.commentId);
  const post = posts.find(p => p.id === postId);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const postComments = comments[postId] || [];
  const index = postComments.findIndex(c => c.id === commentId);
  if (index === -1) return res.status(404).json({ error: "Comment not found" });

  postComments.splice(index, 1);
  res.json({ message: "Comment deleted" });
});

app.listen(PORT, () => {
  console.log(`Day 5 server running on http://localhost:${PORT}`);
});