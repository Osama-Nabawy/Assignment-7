const { Comment, DBServices } = require("../../DB");
const bulkCreateComments = async function (body) {
  const { comments } = body;
  const createdComments = await Comment.bulkCreate(comments);
  return createdComments;
};
const ubdateComment = async function (body) {
  const { id, content } = body;
  const comment = await Comment.update({ content }, { where: { id } });
};
