const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String, },
    email: {
        type: String
    },
    password: {
        type: String
    },
    avatar: {
        type: String
    },
    streak:{
        type: Number
    },
    xp:{    
        type: Number
    },
    level:{
        type: Number
    },
    badges: [
        {
          type: String,
        },
    ],
    },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', UserSchema);