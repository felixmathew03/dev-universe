const Journal = require("../models/Journal");
const User = require("../models/User");

const {
  calculateLevel,
  assignBadges,
} = require("../utils/xpSystem");

// CREATE JOURNAL
const createJournal = async (req, res, next) => {
  try {

    const {
      title,
      content,
      tags,
    } = req.body;

    const journal = await Journal.create({
      userId: req.user.id,
      title,
      content,
      tags: tags.split(","),
    });
    const user = await User.findById(
      req.user.id
    );
    
    user.xp += 20;
    
    user.level = calculateLevel(user.xp);
    
    user.badges = assignBadges(user);
    
    await user.save();
    res.status(201).json(journal);

  } catch (error) {
    next(error)

    res.status(500).json({
      message: error.message,
    });
  }
};


// GET JOURNALS
const getJournals = async (req, res, next) => {
  try {

    const journals = await Journal.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(journals);

  } catch (error) {
    next(error)

    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE JOURNAL
const deleteJournal = async (req, res, next) => {
  try {

    await Journal.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Journal deleted",
    });

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  createJournal,
  getJournals,
  deleteJournal,
};