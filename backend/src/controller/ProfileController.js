const User = require("../schema/UserSchema");


const editProfile = async (req, res)=>{
    const userReq = req.body;
    const user = req.user;
   
    const save = await User.findByIdAndUpdate(
        user.id,
        {
            $set: {
                name : userReq.name,
                about: userReq.about
            }
        },
        {
            new: true,
            runValidators: true
        }
    );
    
    return res.status(200).json({
        name: save.name,
        username: save.username,
        email: save.email,
        about: save.about
    });
}

const getProfile = async (req, res)=>{
    const user = req.user;

    const userDb = await User.findById(user.id);

    return res.status(200).json({
        id: userDb.id,
        name: userDb.name,
        about: userDb.about,
        email: userDb.email,
        username: userDb.username
    });
}

const changeUsername = async (req, res)=>{
    const user = req.user;
    const userReq = req.body;

    const exists = await User.findOne({ username: userReq.username});

    if (!userReq.username?.trim()) {
        return res.status(400).json({
            message: "Username is required"
        });
    }

    if(exists && (user.id!=exists._id.toString())){
        return res.status(409).json({
            message: "user with this username already exists"
        });       
    }

    const userDb = await User.findByIdAndUpdate(
        user.id ,
        {
            $set : {
                username : userReq.username
            }
        },
        {
            new : true,
            runValidators: true
        }
    );
    
    return res.status(200).json({
        id: userDb.id,
        name: userDb.name,
        about: userDb.about,
        username: userDb.username,
        email: userDb.email,
        createdAt: userDb.createdAt,
        updatedAt: userDb.updatedAt
    });
}

module.exports = {
    editProfile,
    getProfile,
    changeUsername
}