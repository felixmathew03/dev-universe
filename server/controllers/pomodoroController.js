const Pomodoro = require("../models/Pomodoro");
const User = require("../models/User");

const {
  calculateLevel,
  assignBadges,
} = require("../utils/xpSystem");

// SAVE SESSION
const saveSession = async (req, res, next) => {
  try {

    const session = await Pomodoro.create({
      userId: req.user.id,
      duration: req.body.duration,
    });
    const user = await User.findById(
      req.user.id
    );
    
    user.xp += 15;
    
    user.level = calculateLevel(user.xp);
    
    user.badges = assignBadges(user);
    
    await user.save();
    res.status(201).json(session);

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET SESSIONS
const getSessions = async (req, res, next) => {
  try {

    const sessions = await Pomodoro.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(sessions);

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  saveSession,
  getSessions,
};