const mongoose = require('mongoose');

const PostSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["DRAFT", "PUBLISHED", "ARCHIVED"],
        default: "DRAFT",
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    tags: [{
        type: String,
        trim: true
    }],
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }],
    views: {
        type: Number,
        default: 0
    },
    readingTime: {
        type: Number
    },
    publishedAt: {
        type: Date
    }
},{
    timestamps: true
});

const Post = mongoose.model(
    "post",
    PostSchema
);

module.exports = Post;