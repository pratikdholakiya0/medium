const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    name : {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        trim: true,
        unique: true,
        lowercase: true
    },
    about: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required : true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String, 
        required: true
    }
}, {
    timestamps: true
});

const User = mongoose.model(
    "user",
    UserSchema
);

module.exports = User;