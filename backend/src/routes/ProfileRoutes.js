const express = require('express');
const router = express.Router();
const auth = require('../middlewares/Auth-filter');

const profileController = require('../controller/ProfileController');

router.use(auth);
router.get('/', profileController.getProfile);
router.put('/changeUsername', profileController.changeUsername);
router.put('/update', profileController.editProfile);

module.exports = router;