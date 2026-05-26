const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res,next) => {
    const { name, email, password } = req.body; 
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }   

        user = new User({
            name,
            email,
            password: await bcrypt.hash(password, 10),
            avatar: `https://ui-avatars.com/api/?name=${name}`,
            streak: 0,
            xp: 0,
            level: 1
        });
        await user.save();
        res.status(201).json({ msg: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        next(error)
        res.status(500).json({ msg: 'Server error' });
    }       
};

exports.loginUser = async (req, res,next) => {
    const { email, password } = req.body; 
    try {
        console.log('hai from login');
        
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }       
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch    ) {
            return res.status(400).json({ msg: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ msg: 'Login successful', token , user: {
            name: user.name,
            email: user.email,
            _id: user._id,
        }});
    } catch (error) {
        console.error(error);
        next(error)
        res.status(500).json({ msg: 'Server error' });
    }
};

exports.getProfile = async (req, res,next) => {
       
    try {
        let user = await User.findOne({ _id: req.user.id }).select('-password');
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }   
        res.json(user);
    } catch (error) {
        console.error(error);
        next(error)
        res.status(500).json({ msg: 'Server error' });
    }
};