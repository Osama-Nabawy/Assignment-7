const { Post, DBServices } = require("../../DB");
const createPost = async function (body) {
    const { title, content, userId } = body;

    const createdPost = await Post.create({ title, content, userId });
    return createdPost;
    
};
const deletePost = async function (params) {
    const { id } = params;
    const postExist = await DBServices.checkExistence({ id }, Post);
    if (typeof postExist === "boolean") {
        throw Error("post not exist", { case: 404 });
    } else {
        const deletedPost = await Post.destroy({ where: { id } });
        return deletedPost;
    }
};
const retrievePost = async function (params) {
    const { id } = params;
    const postExist = await DBServices.checkExistence({ id }, Post);  
    if (typeof postExist === "boolean") {
        throw Error("post not exist", { case: 404 });
    } else {
        const post = await Post.findOne({
            where: { id },
            attributes: ["id", "title"],
            include: [
                {
                    model: User,
                    attributes: ["id", "name"],
                }, {
                    model: Comment,
                    attributes: ["id", "content"],
                }
            ],
        });
        return post;
    }
};
const retrieveAllPosts = async function () { 
    const posts = await Post.findAll({
        attributes: [
            "id",
            "title",
            "content"
        ],
        include: [
            {

                model: Comment,
                attributes: [],
            }
        ],
        group: ["Post.id"],
    });
    return posts;
};
module.exports = { createPost, deletePost, retrievePost, retrieveAllPosts ,};