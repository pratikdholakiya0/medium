const express = require('express');
const app = express();
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require("cookie-parser");

const AuthRoutes = require('./routes/AuthRoutes');
const ProfileRoutes = require('./routes/ProfileRoutes');
const PostRoutes = require('./routes/PostRoutes');
const LikeRouter = require('./routes/LikeRoutes');
const CommentRouter = require('./routes/CommentRoutes');

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());
app.use(helmet())

app.use(express.json());

app.use('/api/auth', AuthRoutes);
app.use('/api/profile', ProfileRoutes);
app.use('/api/posts', PostRoutes);
app.use('/api/posts/like', LikeRouter);
app.use('/api/posts/comment', CommentRouter);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        message: err.message || "Something went wrong"
    });
});

module.exports = app;