const express = require('express');
const app = express();
const PORT = 3002;
app.use(express.json());

let posts = [
  { id: 1, title: "Learning Node.js Basics", author: "john", date: "2026-11-20" },
  { id: 2, title: "Express Routing Guide", author: "claire", date: "2026-11-25" },
  { id: 3, title: "Node vs Python", author: "john", date: "2026-11-28" },
  { id: 4, title: "REST API Design", author: "grace", date: "2026-11-29" },
  { id: 5, title: "Node Middleware Explained", author: "claire", date: "2026-11-30" },
  { id: 6, title: "JavaScript Tips", author: "john", date: "2026-12-01" }
];

// GET /api/posts - with filtering, search, pagination, sorting
app.get('/api/posts', (req, res) => {
  let result = [...posts];
  const { author, search, page = 1, limit = 10, sort } = req.query;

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
    result.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  // 4. Pagination (?page=1&limit=10)
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginated = result.slice(startIndex, endIndex);

  res.json({
    total: result.length,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(result.length / limitNum),
    data: paginated
  });
});

app.listen(PORT, () => {
  console.log(`Day 3 server running on http://localhost:${PORT}`);
});
