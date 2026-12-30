const express = require("express");
const authRoute = express.Router();
const AuthController = require("../controller/auth.controller");

authRoute.get('/', AuthController.getUser);
authRoute.post('/signup', AuthController.signUp);
authRoute.post('/login', AuthController.logIn);

module.exports = { authRoute };