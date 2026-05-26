const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middlewares/authMiddleware"
);

const {
  saveSession,
  getSessions,
} = require(
  "../controllers/pomodoroController"
);


router.use(authMiddleware);

router.post("/", saveSession);

router.get("/", getSessions);

module.exports = router;