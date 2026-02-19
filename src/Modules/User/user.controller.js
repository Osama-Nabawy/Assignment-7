const { Router } = require("express");
const { createdUser , getUser,getUserById,updateUser} = require("./user.service.js");
const router = Router();
router.post("/", async (req, res, next) => {
  try {
    const user = await createdUser(req.body);
    return res
      .status(201)
      .json({ msg: "user created successfully", success: true });
  } catch (error) {
    return res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});
router.get("/", async (req, res, next) => {
  try {
    const user = await getUser(req.body);
    return res
      .status(201)
      .json({ msg: "user retrieved successfully", success: true, user });
  } catch (error) {
    return res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});
router.get("/:id", async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    return res
      .status(201)
      .json({ msg: "user retrieved successfully", success: true, user });
  } catch (error) {
    return res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});
router.put("/", async (req, res, next) => {
  try {
    const user = await updateUser(req.body);
    return res
      .status(201)
      .json({ msg: "user updated successfully", success: true });
  } catch (error) {
    return res
      .status(error.cause || 500)
      .json({ message: error.message, success: false });
  }
});
module.exports = { userRouter: router };