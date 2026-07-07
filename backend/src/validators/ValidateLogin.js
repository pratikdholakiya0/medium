const { body, validationResult} = require('express-validator');

const ValidateLogin =[
    body('email').isEmail().withMessage("Email is required!"),
    body('password').notEmpty().withMessage("Password is required"),
    (req, res, next)=>{
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    } 
]

module.exports = ValidateLogin