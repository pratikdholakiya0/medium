const mongoose = require('mongoose');
const Auth = require('../middlewares/Auth-filter');

const CommentSchema = mongoose.Schema({
    content: {
        type: String, 
        required: true,
        trim: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }, 
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
        required: true
    }
},{
    timestamps: true
});

const Comment = mongoose.model(
    "comment",
    CommentSchema
);

module.exports = Comment;