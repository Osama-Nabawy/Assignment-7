const { DataTypes } = require("sequelize");
const { sequelize } = require("../connection.js");
const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      AutoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      set: function (value) {
        this.setDataValue("email", value.toLowerCase());
      },
      validate: {
        isEmail: { msg: "must be a valid email" },
      },
    },
    password: {
      type: DataTypes.STRING,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password must be greater than 6 characters");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeCreate: (user) => {
        function checkNameLength(name) {
          if (!name || name.length <= 2) {
            throw new Error("Name must be greater than 2 characters");
          }
        }
        checkNameLength(user.name);
      },
    },
  },
);

module.exports = { User };
