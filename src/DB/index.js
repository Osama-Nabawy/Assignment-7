const { sequelize, connectDB } = require("./connection.js");

const { User } = require("./Models/users.model.js");
const { Post } = require("./Models/posts.model.js");
const { Comment } = require("./Models/comments.model.js");
const DBServices = require("./db.service.js");


module.exports = { sequelize, connectDB, User, Post, Comment, DBServices };
