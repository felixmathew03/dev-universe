const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middlewares/authMiddleware"
);

const {
  updateProfile,
  changePassword,
} = require(
  "../controllers/settingsController"
);


// PROTECTED ROUTES
router.use(authMiddleware);


// UPDATE PROFILE
router.put(
  "/profile",
  updateProfile
);


// CHANGE PASSWORD
router.put(
  "/password",
  changePassword
);


module.exports = router;