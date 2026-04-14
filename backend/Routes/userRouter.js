const express = require("express");
const userRouter = express.Router();
const userController = require("../Controller/userController");

userRouter.get("/", userController.getLinks);
userRouter.post("/", userController.CreateLink);
userRouter.delete("/:id", userController.deleteLink);
userRouter.put("/:id", userController.editLink);

module.exports = userRouter;
