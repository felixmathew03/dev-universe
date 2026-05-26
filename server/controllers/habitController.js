const Habit = require("../models/Habit");
const User = require("../models/User");
const {
    calculateLevel,
    assignBadges,
  } = require("../utils/xpSystem");

// CREATE HABIT
const createHabit = async (req, res, next) => {
  try {
    const habit = await Habit.create({
      userId: req.user.id,
      title: req.body.title,
    });

    res.status(201).json(habit);

  } catch (error) {
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET HABITS
const getHabits = async (req, res, next) => {
  try {
    const habits = await Habit.find({
      userId: req.user.id,
    });

    res.json(habits);

  } catch (error) {
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE HABIT
const deleteHabit = async (req, res, next) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);

    res.json({
      message: "Habit deleted",
    });

  } catch (error) {
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// COMPLETE HABIT
const completeHabit = async (req, res, next) => {
  try {

    const habit = await Habit.findById(req.params.id);

    const today = new Date().toISOString().split("T")[0];

    if (!habit.completedDates.includes(today)) {

      habit.completedDates.push(today);

      habit.streakCount += 1;

      await habit.save();
    }
    const user = await User.findById(
        req.user.id
      );
      
      user.xp += 10;
      
      user.level = calculateLevel(user.xp);
      
      user.badges = assignBadges(user);
      
      await user.save();
    res.json(habit);

  } catch (error) {
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  createHabit,
  getHabits,
  deleteHabit,
  completeHabit,
};