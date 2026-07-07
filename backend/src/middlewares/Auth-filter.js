const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../schema/UserSchema');

const Auth = async (req, res, next)=>{
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Token is missing"
        });
    }

    const token = authHeader.split(" ")[1];
    try{
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "User does not exist"
            });
        }
        req.user = decoded;

        next();
    }catch(error){

        console.log(error);
        
        return res.status(401).json({
            message : "invalid token"
        });
    }
}

module.exports = Auth