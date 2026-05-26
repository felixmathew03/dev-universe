const Project = require("../models/Project");
const User = require("../models/User");

const {
  calculateLevel,
  assignBadges,
} = require("../utils/xpSystem");

// CREATE PROJECT
const createProject = async (req, res, next) => {
  try {

    const {
      title,
      description,
      githubLink,
      liveLink,
      techStack,
    } = req.body;
    const project = await Project.create({
      userId: req.user.id,
      title,
      description,
      githubLink,
      liveLink,
      techStack: techStack.split(","),
      image: req.file
        ? req.file.filename
        : "",
    });
    const user = await User.findById(
        req.user.id
      );
      
      user.xp += 50;
      
      user.level = calculateLevel(user.xp);
      
      user.badges = assignBadges(user);
      
      await user.save();
    res.status(201).json(project);

  } catch (error) {
    console.log(error.message)
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET PROJECTS
const getProjects = async (req, res, next) => {
  try {

    const projects = await Project.find({
      userId: req.user.id,
    });

    res.json(projects);

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE PROJECT
const deleteProject = async (req, res, next) => {
  try {

    await Project.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Project deleted",
    });

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  createProject,
  getProjects,
  deleteProject,
};