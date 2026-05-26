const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middlewares/authMiddleware"
);

const upload = require("../config/multer");

const {
  createProject,
  getProjects,
  deleteProject,
} = require("../controllers/projectController");


router.use(authMiddleware);


router.post(
  "/",
  upload.single("image"),
  createProject
);

router.get("/", getProjects);

router.delete("/:id", deleteProject);


module.exports = router;