const Comment = require('../schema/CommentSchema');
const Post = require('../schema/PostSchema');

const addComment = async (req, res)=>{
    const user = req.user;
    const commentReq = req.body;
    const postId = req.params.id;

    const comment = new Comment({
        content: commentReq.content,
        author: user.id,
        post: postId
    });

    const post = await Post.findById(postId);
    
    if(!post){
        return res.status(404).json({
            message: "post not found"
        });
    }

    const save = await comment.save();

    return res.status(200).json(save);
}

const editComment = async (req, res)=>{
    const user = req.user;
    const commentReq = req.body;
    const commentId = req.params.id;

    const comment = await Comment.findOne(
        {
            _id: commentId,
            author: user.id
        }
    );

    if(!comment){
        return res.status(404).json({
            message: "comment not found!"
        });
    }

    const save = await Comment.findByIdAndUpdate(
        { _id : commentId },
        {
            $set : {
                content : commentReq.content
            }
        },{
            new: true
        }
    );

    return res.status(200).json(save);
}

const getComments = async (req, res)=>{
    const postId = req.params.id;

    const comments = await Comment.find({
        post: postId
    }).populate("author", "name username");

    return res.json(comments);
}

const getCommentsByPost = async (postId) => {
    return Comment.find({ post: postId }).populate("author", "name username");
};

const deleteCommets = async (req, res)=>{
    const user = req.user;
    const commentId = req.params.id

    const comment = await Comment.findOneAndDelete({
        _id: commentId,
        author: user.id
    });

    if(!comment){
        return res.status(404).json({
            message: "Comment not found"
        });
    }
    return res.status(200).json({
        message: "Comment deleted successfully"
    });
}

module.exports = {
    addComment,
    editComment,
    getComments,
    getCommentsByPost,
    deleteCommets
}