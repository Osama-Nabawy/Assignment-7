const { DataTypes } = require("sequelize");
const { sequelize } = require("../connection.js");
const Comment = sequelize.define(
  "Comment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    content: {
      type: DataTypes.TEXT,
    },
    postid: {
      type: DataTypes.INTEGER,
      foreignKey: true,
      references: {
        model: "Post",
        key: "id",
      },
    },
    userid: {
      type: DataTypes.INTEGER,
      foreignKey: true,
      references: {
        model: "Users",
        key: "id",
      },
    },
  },
  {
    timestamps: true,
  },
);
module.exports = { Comment };
