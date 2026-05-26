const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middlewares/authMiddleware"
);

const {
  createJournal,
  getJournals,
  deleteJournal,
} = require(
  "../controllers/journalController"
);


router.use(authMiddleware);

router.post("/", createJournal);

router.get("/", getJournals);

router.delete("/:id", deleteJournal);


module.exports = router;