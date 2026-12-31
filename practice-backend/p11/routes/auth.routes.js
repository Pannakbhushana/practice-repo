const express = require("express");
const authRouter = express.Router();
const AuthController = require("../controller/auth.controller");

authRouter.get("/", AuthController.getUser);
authRouter.post("/signup", AuthController.signUp);
authRouter.post("/login", AuthController.logIn);



module.exports = {authRouter}

