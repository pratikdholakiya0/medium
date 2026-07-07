const express = require('express');
const Auth = require('../middlewares/Auth-filter');
const router = express.Router();

const CommentController = require('../controller/CommentController');

router.use(Auth);

router.post('/:id', CommentController.addComment);
router.put('/:id', CommentController.editComment);
router.delete('/:id', CommentController.deleteCommets);

module.exports = router