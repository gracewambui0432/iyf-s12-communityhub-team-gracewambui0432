const Post = require('../models/Post');

const getAllPosts = async (req, res, next) => {
    try {
        const posts = await Post.find()
            .populate('author', 'username')
            .sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) { next(error); }
};

const getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'username email');
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.json(post);
    } catch (error) { next(error); }
};

const createPost = async (req, res, next) => {
    try {
        const { title, content, tags } = req.body;
        const post = new Post({
            title,
            content,
            author: req.user._id,
            tags
        });
        await post.save();
        await post.populate('author', 'username email');
        res.status(201).json(post);
    } catch (error) { next(error); }
};

const updatePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: 'You can only edit your own posts' });
        }
        const { title, content, tags } = req.body;
        post.title = title || post.title;
        post.content = content || post.content;
        post.tags = tags || post.tags;
        await post.save();
        res.json(post);
    } catch (error) { next(error); }
};

const deletePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        if (post.author.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: 'You can only delete your own posts' });
        }
        await post.deleteOne();
        res.json({ message: 'Post deleted' });
    } catch (error) { next(error); }
};

const likePost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        await post.like();
        res.json(post);
    } catch (error) { next(error); }
};

const forceDelete = async (req, res, next) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post not found' });
        res.json({ message: 'Post force deleted by admin' });
    } catch (error) { next(error); }
};

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    likePost,
    forceDelete
};
