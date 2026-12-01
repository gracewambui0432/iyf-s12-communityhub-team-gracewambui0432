const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postsController');
const commentsController = require('../controllers/commentsController');
const validatePost = require('../middleware/validatePost');
const asyncHandler = require('../middleware/asyncHandler');
const ApiError = require('../middleware/ApiError');

router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);
router.post('/', validatePost, postsController.createPost);
router.put('/:id', validatePost, postsController.updatePost);
router.delete('/:id', postsController.deletePost);
router.post('/:id/like', postsController.likePost);

// Task 21.4: Comments routes
router.get('/:postId/comments', commentsController.getComments);
router.post('/:postId/comments', commentsController.createComment);
router.delete('/:postId/comments/:commentId', commentsController.deleteComment);

router.get('/error-test', (req, res, next) => next(new ApiError('Something went wrong', 500)));
module.exports = router;