const express = require('express');
const router = express.Router();

const validateRegister = require('../validators/ValidateRegister')
const validateLogin = require('../validators/ValidateLogin');
const UserController = require('../controller/AuthController');
const AuthLimit = require('../middlewares/Auth-limiter');

router.post('/register',AuthLimit, validateRegister, UserController.register);
router.post('/login',AuthLimit, validateLogin, UserController.login);
router.post('/refresh', UserController.refresh)

module.exports = router;