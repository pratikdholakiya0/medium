const rateLimit = require('express-rate-limit');

const AuthLimit = rateLimit({
    windowMs: 60 * 15 * 1000,
    max: 5,
    message: {
        message : "Too many attempts, please try again later"
    },
    standardHeaders: true,
    legacyHeaders: false
});

module.exports = AuthLimit;