const store = require('../data/store');
const ApiError = require('../middleware/ApiError');
exports.getAllPosts = (req, res) => res.json(store.posts);
exports.getPostById = (req, res, next) => {
  const post = store.posts.find(p => p.id === Number(req.params.id));
  if (!post) return next(new ApiError('Post not found', 404));
  res.json(post);
};
exports.createPost = (req, res) => {
  const post = { id: store.nextId++, ...req.body, createdAt: new Date().toISOString(), likes: 0 };
  store.posts.push(post);
  res.status(201).json({ message: 'Post created', post });
};
exports.likePost = (req, res, next) => {
  const post = store.posts.find(p => p.id === Number(req.params.id));
  if (!post) return next(new ApiError('Post not found', 404));
  post.likes += 1;
  res.json(post);
};
