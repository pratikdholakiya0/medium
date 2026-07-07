const Post = require('../schema/PostSchema');

const likeUnlikePost = async (req, res)=>{
    const postId = req.params.id;
    const user = req.user;

    const post = await Post.findOne({
        _id: postId
    });

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }
    
    const liked = post.likes.some(
        id => id.toString()===user.id
    );
    
    if(liked){
        post.likes.pull(user.id);
    }else{
        post.likes.addToSet(user.id);
    }
    
    await post.save();

    return res.status(200).json({
        liked: !liked,
        totalLikes: post.likes.length,
        likes: post.likes
    });
}

module.exports = {
    likeUnlikePost
}