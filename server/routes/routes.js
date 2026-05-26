const authRoutes = require('./authRoutes');
const habitRoutes = require('./habitRoutes');
const dashboardRoute = require('./dashboardRoute');
const projectRoutes = require('./projectRoutes');
const journalRoutes = require('./journalRoutes');
const pomodoroRoutes = require('./pomodoroRoutes');
const settingsRoutes = require('./settingsRoutes');

module.exports = (app) => {
    app.use('/api/auth', authRoutes);
    app.use('/api/habits', habitRoutes);
    app.use('/api/dashboard', dashboardRoute);
    app.use('/api/projects', projectRoutes);
    app.use('/api/journals', journalRoutes);
    app.use('/api/pomodoros', pomodoroRoutes);
    app.use('/api/settings', settingsRoutes);
}