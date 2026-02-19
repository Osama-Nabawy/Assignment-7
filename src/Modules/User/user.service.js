const { User, DBServices } = require("../../DB");
const createUser = async function (body) {
  const { name, email, password } = body;
  const userExist = await DBServices.checkExistence({ email }, User);
  if (typeof userExist !== "boolean") {
    throw Error("user already exist", { case: 409 });
  } else {
    const createdUser = await User.create({ name, email, password });
    return createdUser;
  }
};

const updateUser = async function (id, body) {
  const { name, email, password } = body;
  const userExist = await DBServices.checkExistence({ id }, User);
  if (typeof userExist === "boolean") {
    throw Error("user not exist", { case: 404 });
  } else {
    const updatedUser = await User.update(
      { name, email, password },
      { where: { id } },
    );
    return updatedUser;
  }
};

const getUser = async function (email) {
  const userExist = await DBServices.checkExistence({ email }, User);
  if (typeof userExist === "boolean") {
    throw Error("user not exist", { case: 404 });
  } else {
    const user = await User.findOne({ where: { email } });
    return user;
  }
};
const getUserById = async function (id) {
  const userExist = await DBServices.checkExistence({ id }, User );
  if (typeof userExist === "boolean") {
    throw Error("user not exist", { case: 404 });
  } else {
    const user = await User.findOne({
      where: { id },
      attributes: { exclude: ["role"] },
    });
    return user;
  }
};


module.exports = { createUser, updateUser, getUser , getUserById};
