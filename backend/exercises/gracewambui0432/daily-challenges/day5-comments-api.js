const express = require('express');
const app = express();
const PORT = 3005;

app.use(express.json());

const posts = [
  { id: 1, title: "Learning Node.js", author: "John", content: "Node basics", createdAt: "2026-11-27T10:00:00Z" },
  { id: 2, title: "Express Routing", author: "Grace", content: "Routes are fun", createdAt: "2026-11-28T10:00:00Z" },
  { id: 3, title: "Node Middleware", author: "John", content: "Middleware explained", createdAt: "2026-11-29T10:00:00Z" },
  { id: 4, title: "React Basics", author: "Claire", content: "Components", createdAt: "2026-11-29T12:00:00Z" },
  { id: 5, title: "Node and Express", author: "Grace", content: "Building APIs", createdAt: "2026-11-29T14:00:00Z" },
];

let comments = [
  { id: 1, postId: 1, author: "Grace", text: "Great intro!", createdAt: "2026-11-27T11:00:00Z" },
  { id: 2, postId: 1, author: "Claire", text: "Very helpful", createdAt: "2026-11-27T12:00:00Z" },
  { id: 3, postId: 5, author: "John", text: "Nice API example", createdAt: "2026-11-29T15:00:00Z" },
];
let nextCommentId = 4;

// GET /api/posts/:id/comments - Get post comments
app.get('/api/posts/:id/comments', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) return res.status(404).json({ error: "Post not found" });

  const postComments = comments.filter(c => c.postId === postId);
  res.json({ total: postComments.length, data: postComments });
});

// POST /api/posts/:id/comments - Add comment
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
    createdAt: new Date().toISOString()
  };
  comments.push(newComment);
  res.status(201).json(newComment);
});

// DELETE /api/posts/:id/comments/:commentId - Delete comment
app.delete('/api/posts/:id/comments/:commentId', (req, res) => {
  const postId = parseInt(req.params.id);
  const commentId = parseInt(req.params.commentId);

  const index = comments.findIndex(c => c.id === commentId && c.postId === postId);
  if (index === -1) return res.status(404).json({ error: "Comment not found" });

  const deleted = comments.splice(index, 1)[0];
  res.json({ message: "Comment deleted", deleted });
});

app.listen(PORT, () => console.log(`Day 5 Server running on http://localhost:${PORT}`));