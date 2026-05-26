const Habit = require("../models/Habit");

const getDashboardStats = async (req, res, next) => {
  try {

    const habits = await Habit.find({
      userId: req.user.id,
    });

    // TOTAL HABITS
    const totalHabits = habits.length;

    // TOTAL COMPLETIONS
    const totalCompleted = habits.reduce(
      (acc, habit) => acc + habit.completedDates.length,
      0
    );

    // LONGEST STREAK
    const longestStreak = habits.reduce(
      (max, habit) =>
        habit.streakCount > max
          ? habit.streakCount
          : max,
      0
    );

    // WEEKLY PRODUCTIVITY
    const weeklyData = [
      { day: "Mon", completed: 0 },
      { day: "Tue", completed: 0 },
      { day: "Wed", completed: 0 },
      { day: "Thu", completed: 0 },
      { day: "Fri", completed: 0 },
      { day: "Sat", completed: 0 },
      { day: "Sun", completed: 0 },
    ];

    habits.forEach((habit) => {

      habit.completedDates.forEach((date) => {

        const day = new Date(date).getDay();

        const map = {
          1: "Mon",
          2: "Tue",
          3: "Wed",
          4: "Thu",
          5: "Fri",
          6: "Sat",
          0: "Sun",
        };

        const found = weeklyData.find(
          (item) => item.day === map[day]
        );

        if (found) {
          found.completed += 1;
        }
      });
    });

    // HABIT CHART
    const habitChart = habits.map((habit) => ({
      habit: habit.title,
      streak: habit.streakCount,
    }));


    res.json({
      totalHabits,
      totalCompleted,
      longestStreak,
      weeklyData,
      habitChart,
    });

  } catch (error) {
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};