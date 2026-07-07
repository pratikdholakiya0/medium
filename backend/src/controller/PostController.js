const e = require('express');
const Post = require('../schema/PostSchema');
const CommentController = require('../controller/CommentController');

const createPost = async (req, res)=>{
    const user = req.user;
    const postReq = req.body;

    try{
        const calculatedTime = Math.ceil(postReq.content.trim().split(/\s+/).length/60);

        const post = new Post({
            title: postReq.title,
            content: postReq.content,
            status: postReq.status,
            author: user.id,
            tags: postReq.tags,
            likes: [],
            views: 0,
            readingTime: calculatedTime,
            publishedAt: postReq.status=="DRAFT"? null: new Date(),
        });

        const save = await post.save();
        return res.status(201).json(save);
    }catch(error){
        return res.status(409).json(error.message)
    }
}

const editPost = async (req, res)=>{
    const user = req.user;
    const postId = req.params.id;
    const postReq = req.body;

    try{
        const calculatedTime = Math.ceil(postReq.content.trim().split(/\s+/).length/60);

        const post = await Post.findOneAndUpdate(
            {
                _id: postId,
                author: user.id
            },
            {
                title: postReq.title,
                content: postReq.content,
                tags: postReq.tags,
                readingTime: calculatedTime
            },{
                new : true
            });

        if(!post){
            return res.status(404).json({
                message : "Post not found!"
            });
        }
        return res.status(201).json(post);
    }catch(error){
        return res.status(409).json(error.message)
    }
}

const getPost = async (req, res)=>{
    const postId = req.params.id;

    const post = await Post.findByIdAndUpdate(
        postId,
        {
            $inc: {
                views: 1
            }
        }, {
            new: true
        }
    );
    
    if(!post){
        return res.status(404).json({
            message: "Post not found"
        });
    }    

    const comments = await CommentController.getCommentsByPost(postId);
    
    
    return res.status(200).json({
        id: post.id,
        title: post.title,
        content: post.content,
        status: post.status,
        author: post.author,
        tags: post.tags,
        likes: post.likes,
        comments: comments,
        views: post.views,
        readingTime: post.readingTime,
        publishedAt: post.publishedAt
    });
}

const getPosts = async (req, res)=>{
    const user = req.user;

    const posts = await Post.find({
        author: user.id
    }).sort({
        createdAt: -1
    });
    
    return res.status(200).json(posts);
}

const deletePost = async (req, res)=>{
    const user = req.user;
    const postId = req.params.id;

    const post = await Post.findOneAndDelete({
        _id: postId,
        author: user.id
    });

    if(!post){
        return res.status(404).json({
            message: "Post not found or you are not authorized"
        });
    }

    return res.status(200).json({
        message: "post deleted successfully"
    });
}

const publishArticle = async (req, res)=>{
    const user = req.user;
    const postId = req.params.id;
    
    try { 
        const post = await Post.findOneAndUpdate({
                _id: postId,
                author: user.id
            }, {
                status : "PUBLISHED",
                publishedAt: new Date()
            },{
                new : true
            }
        );

        if(!post){
            return res.status(404).json({
                message: "Post not found!"
            });
        }
        
        return res.status(200).json({
            id: post.id,
            title: post.title,
            content: post.content,
            status: post.status,
            author: post.author,
            tags: post.tags,
            readingTime: post.readingTime,
            publishedAt: post.publishedAt
        });
    }catch(error){
        return res.json({
            message : error.message
        });
    }
}

module.exports = {
    createPost,
    editPost,
    getPost,
    getPosts,
    deletePost,
    publishArticle
} 