const express = require("express");

const router = express.Router();

const {
  createHabit,
  getHabits,
  deleteHabit,
  completeHabit,
} = require("../controllers/habitController");

const authMiddleware = require("../middlewares/authMiddleware");

router.use(authMiddleware);

router.post("/", createHabit);

router.get("/", getHabits);

router.delete("/:id", deleteHabit);

router.put("/:id/complete", completeHabit);

module.exports = router;