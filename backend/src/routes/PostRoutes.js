const express = require('express');
const router = express.Router();
const auth = require('../middlewares/Auth-filter');

const PostController = require('../controller/PostController');

router.use(auth);
router.get('/:id', PostController.getPost);
router.get('/', PostController.getPosts);

router.post('/create', PostController.createPost);
router.put('/publish/:id', PostController.publishArticle);
router.put('/:id', PostController.editPost);
router.delete('/:id', PostController.deletePost);

module.exports = router;