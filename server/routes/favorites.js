const express = require('express');
const router = express.Router();
const Favorites = require('../models/favorites.js');
const Users = require('../models/users.js');
 
router.post('/toggle', async (req, res) => {
    try {
        const { user_id, url } = req.body;
                if (!user_id || !url) {
            return res.status(400).json({
                success: false,
                error: 'user_id and url are required'
            });
        }
        const like = await Favorites.findOne({user_id, url});
        let action = "";
        if (!like) {
            const newLike = new Favorites({user_id, url});
            await newLike.save();
            action = 'added';
        }
        else {
            await Favorites.findOneAndDelete({user_id, url});
            action = "removed"
        }
        return res.status(200).json({
            success: true,
            result : {
                user_id,
                url,
                action
            }
        }
        )
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            error: err.toString()
        });   
    }
});

router.get('/:user_id', async (req, res) => {
    try {
        const { user_id } = req.params;
        const myLikes = await Favorites.find({ user_id });
        if (myLikes.length === 0) {
            return res.status(200).json({
                success: true,
                result: []
            })
        }
        else {
            return res.status(200).json({
                success: true,
                result: myLikes
            })
        }
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            error: err.toString()
        });   
    }
});

module.exports = router;
