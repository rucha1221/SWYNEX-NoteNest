const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const authController = require("../controllers/auth.js");

router.get("/signup", authController.getSignup);

router.post("/signup", wrapAsync(authController.postSignup));

router.get("/login", authController.getLogin);

router.post("/login", authController.postLogin);

router.post("/logout", authController.postLogout);

router.get("/check-auth", authController.checkAuth);

module.exports = router;
