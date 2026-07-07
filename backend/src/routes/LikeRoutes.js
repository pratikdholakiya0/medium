const express = require('express');
const Auth = require('../middlewares/Auth-filter');
const router = express.Router();

const LikeController = require('../controller/LikeController');

router.use(Auth);
router.put('/:id', LikeController.likeUnlikePost)

module.exports = router