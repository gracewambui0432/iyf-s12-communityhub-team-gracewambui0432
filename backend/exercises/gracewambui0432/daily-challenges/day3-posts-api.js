const express = require('express');
const app = express();
const PORT = 3003;

app.use(express.json());

const posts = [
  { id: 1, title: 'Learning Node.js', author: 'John', content: 'Node basics', createdAt: '2026-11-27T10:00:00Z' },
  { id: 2, title: 'Express Routing', author: 'Grace', content: 'Routes are fun', createdAt: '2026-11-28T10:00:00Z' },
  { id: 3, title: 'Node Middleware', author: 'John', content: 'Middleware explained', createdAt: '2026-11-29T10:00:00Z' },
  { id: 4, title: 'React Basics', author: 'Claire', content: 'Components', createdAt: '2026-11-29T12:00:00Z' },
  { id: 5, title: 'Node and Express', author: 'Grace', content: 'Building APIs', createdAt: '2026-11-29T14:00:00Z' }
];

app.get('/api/posts', (req, res) => {
  let result = [...posts];

  const { author, search, sort, page = 1, limit = 10 } = req.query;

  // 1. Filter by author (?author=john)
  if (author) {
    result = result.filter(p => p.author.toLowerCase() === author.toLowerCase());
  }

  // 2. Search in title (?search=node)
  if (search) {
    result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  }

  // 3. Sorting (?sort=newest or ?sort=oldest)
  if (sort === 'newest') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  // 4. Pagination (?page=1&limit=2)
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const paginated = result.slice(startIndex, startIndex + limitNum);

  res.json({
    total: result.length,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(result.length / limitNum),
    data: paginated
  });
});

app.listen(PORT, () => {
  console.log(`Day 3 Server running at http://localhost:${PORT}`);
});