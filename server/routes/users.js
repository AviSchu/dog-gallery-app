
const express = require('express');
const router = express.Router();
const Users = require('../models/users.js');




router.post('/login', async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) {
            return res.status(400).json({
                success: false,
                error: 'Please enter a username'
            });
        }

        let user = await Users.findOne({ username });

        if (!user) {
            user = await Users.create({ username });
        }

        return res.status(200).json({
            success: true,
            result: user
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.toString()
        });
    }
});
router.put('/profile-picture', async (req, res) => {
    try {
        const { user_id, profilePicture } = req.body;
        if (!user_id || !profilePicture) {
            return res.status(400).json({
                success: false,
                error: 'user_id and profilePicture are required'
            });
        }
        const user = await Users.findByIdAndUpdate(
            user_id,
            { profilePicture },
            { new: true, runValidators: true }
        );
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }
        return res.status(200).json({
            success: true,
            result: user
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.toString()
        });
    }
});

router.get('/', async (req, res) => {
    try {
        const users = await Users.find();
        return res.status(200).json({
            success: true,
            result: users
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.toString()
        });
    }
});

module.exports = router;
