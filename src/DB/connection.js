const { Sequelize } = require("sequelize");
const sequelize = new Sequelize("assignment7", "root", "OsamaMnM99$$", {
  host: "loaclhost",
  dialect: "mysql",
});

function connectDB() {
  sequelize
    .authenticate()
    .then(() => {
      console.log("db connected successfully");
    })
    .catch((error) => {
      console.log("fail to connect to db");
    });
}

module.exports = { connectDB, sequelize };