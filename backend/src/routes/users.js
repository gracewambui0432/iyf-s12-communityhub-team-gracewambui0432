const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const asyncHandler = require('../middleware/asyncHandler');
const fetchUsers = async () => { return require('../data/store').users; };
router.get('/', asyncHandler(async (req, res) => { const users = await fetchUsers(); res.json(users); }));
router.get('/:id', usersController.getUserById);
router.post('/', usersController.createUser);
module.exports = router;
