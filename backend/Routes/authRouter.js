const express = require("express");
const authRouter = express.Router();

const authController = require("../Controller/authController");

authRouter.post("/login", authController.postLogin);
authRouter.post("/signUp", authController.postSignUp);
authRouter.get("/getData", authController.getUserData);

authRouter.get("/status", authController.getAuthStatus);

authRouter.post("/logout", authController.postLogout);

module.exports = authRouter;
