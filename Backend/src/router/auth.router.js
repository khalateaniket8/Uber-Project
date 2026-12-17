const express = require("express");
const authController = require("../controller/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.get("/logOut", authController.logOutUser);
router.get("/profile", authMiddleware.authUserProfileMiddleware, authController.profileUser);

module.exports = router;