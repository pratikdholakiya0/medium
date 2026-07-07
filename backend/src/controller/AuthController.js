const User = require('../schema/UserSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const jwtUtil = require('../utils/jwtUtil');
const SALT_ROUNDS = 10;

const register = async (req, res) =>{
    try{
        const pass = await bcrypt.hash(req.body.password, SALT_ROUNDS);

        const user = new User({
            username: crypto.randomUUID().toString(),
            name: req.body.name,
            email: req.body.email,
            password: pass
        });

        const exists = await User.findOne({email: user.email});

        if(exists){
            throw new Error("User already exists with this email")
        }

        const save = await user.save();

        const token = await jwtUtil.generateAccessToken(save);        
        const refreshToken = await jwtUtil.generateRefreshToken(save);

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
                token: token
            });
    }catch(e){
        res.status(409).json({
            message: e.message
        });
    }
}

const login = async (req, res)=>{
    try{

        const email = req.body.email;
        const pass = req.body.password;

        const user = await User.findOne({
            email: email
        });

        if(!user){
            return res.status(401).json({ 
                message: "Invalid email or password" 
            });
        }
        
        const match = await bcrypt.compare(pass, user.password);

        if(match){
            const accessToken = await jwtUtil.generateAccessToken(user);
            const refreshToken = await jwtUtil.generateRefreshToken(user);

            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge: 7 * 24 * 60 * 60 * 1000
            });

            return res.status(200).json({
                token: accessToken
            });
        }

        return res.status(401).json({
            message: "Invalid email or password!"
        });

    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }
}

const refresh= async (req, res)=>{
    const cookie = req.cookies;

    const refresh = cookie.refreshToken;
    const decoded = await jwt.verify(
        refresh,
        process.env.JWT_REFRESH_SECRET
    );
    
    const user = await User.findOne({_id : decoded.id});

    if(user){
        const token = await jwtUtil.generateAccessToken(user);
        return res.status(200).json({
            "token": token
        });
    }
}

module.exports = {register, login, refresh}