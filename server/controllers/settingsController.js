const bcrypt = require("bcryptjs");

const User = require("../models/User");


// UPDATE PROFILE
const updateProfile = async (req, res, next) => {
  try {

    const {
      username,
      email,
    } = req.body;

    const updatedUser =
      await User.findByIdAndUpdate(
        req.user.id,
        {
          username,
          email,
        },
        {
          new: true,
        }
      ).select("-password");


    res.json({
      message: "Profile updated",
      user: updatedUser,
    });

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


// CHANGE PASSWORD
const changePassword = async (req, res, next) => {
  try {

    const {
      currentPassword,
      newPassword,
    } = req.body;

    const user = await User.findById(
      req.user.id
    );


    // CHECK CURRENT PASSWORD
    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {

      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }


    // HASH NEW PASSWORD
    const hashedPassword =
      await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();


    res.json({
      message: "Password updated successfully",
    });

  } catch (error) {
    
    next(error)
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  updateProfile,
  changePassword,
};