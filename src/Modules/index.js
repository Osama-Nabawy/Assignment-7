const { userRouter } = require("./User/user.controller.js");
const { postRouter } = require("./Post/post.controller.js");
const { commentRouter } = require("./Comment/comment.controller.js");
module.exports = { userRouter, postRouter, commentRouter };
