const { Router } = require("express");
const { createPost ,deletePost,retrievePost,retrieveAllPosts } = require("./post.service.js");
const router = Router();
router.post("/", async (req, res, next) => {
    try {
        const post = await createPost(req.body);
        return res
            .status(201)
            .json({ msg: "post created successfully", success: true, post });
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false });
    }
});
router.delete("/:id", async (req, res, next) => {
    try {
        const post = await deletePost(req.params);
        return res
            .status(200)
            .json({ msg: "post deleted successfully", success: true, post });
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false });
    }
});
router.get("/:id", async (req, res, next) => {
    try {
        const post = await retrievePost(req.params);
        return res
            .status(200)
            .json({ msg: "post retrieved successfully", success: true, post });
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false });
    }
});
router.get("/", async (req, res, next) => {
    try {
        const posts = await retrieveAllPosts();
        return res
            .status(200)
            .json({ msg: "posts retrieved successfully", success: true, posts });
    } catch (error) {
        return res
            .status(error.cause || 500)
            .json({ message: error.message, success: false });
    }
});
module.exports = { postRouter: router };