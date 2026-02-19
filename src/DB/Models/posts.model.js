const { DataTypes } = require("sequelize");
const { sequelize } = require("../connection.js");
const Post = sequelize.define(
  "Post",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      AutoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
    },
    content: {
      type: DataTypes.TEXT,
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
    paranoid: true,
  },
);
module.exports = { Post };
