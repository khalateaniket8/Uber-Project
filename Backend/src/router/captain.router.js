const express = require("express");
const captainController = require("../controller/captain.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/register", captainController.registerCaptain);
router.post("/login", captainController.loginCaptain);
router.get("/logOut", captainController.logOutCaptain);
router.get("/profile", authMiddleware.authCaptainMiddleware, captainController.profileCaptain);

module.exports = router;