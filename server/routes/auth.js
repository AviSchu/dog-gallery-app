const bcrypt = require('bcryptjs')
const User = require('../models/users.js')
const express = require('express')
const jwt = require('jsonwebtoken')
const router = new express.Router();



async function login(username, password) {
    const user = await User.findOne({ username });
    if (!user) {
        return false;
    }
    const correct = await bcrypt.compare(password, user.password);
    if (!correct) {
        return false;
    }
    const token = jwt.sign(
        {
        _id: user._id,
        username: user.username,
        profilePicture: user.profilePicture || ''
        },
        process.env.SECRET,
        {expiresIn:'1h'}
    )
    return {
        _id: user._id,
        username: user.username,
        profilePicture: user.profilePicture || '',
        token
    };
}

async function signup(username, password) {
    const user = new User({ username, password });
    await user.save();
    
    const token = jwt.sign(
        {
        _id: user._id,
        username: user.username,
        profilePicture: user.profilePicture || ''
        },
        process.env.SECRET,
        {expiresIn:'1h'}
    )
    return {
        _id: user._id,
        username: user.username,
        profilePicture: user.profilePicture || '',
        token
    };
}

async function changePassword(username, old_password, new_password) {
    const user = await User.findOne({username});
    if(!user){
        return false;
    }
    const correct = await bcrypt.compare(old_password, user.password);
    if (correct){
        user.password = new_password;
        await user.save();
    }
    return correct;
    
}

router.post('/login', async (req, res) =>{
    try {
        const {username, password} = req.body;
        if(!username || !password){
            return res.status(400).json({success: false, error: 'missing username or password'})
        }
        const user = await login(username, password);
        if (!user){
            return res.status(400).json({success: false, error: 'bad username or password'})
        }
        res.status(200).json({success: true, result: user});
    } catch(e){
        console.error(e);
        res.status(500).json({success: false, error: 'internal error'});
    }

})

router.post('/signup', async (req, res) =>{
    try {
        const {username, password} = req.body;
        if(!username || !password){
            return res.status(400).json({success: false, error: 'missing username or password'})
        }
        const user = await signup(username, password);
        
        res.status(200).json({success: true, result: user});
    } catch(e){
        if (e.code === 11000) {
            return res.status(400).json({success: false, error: 'Username already exists'});
        }
        console.error(e);
        res.status(500).json({success: false, error: 'internal error'});
    }

})

router.patch('/password', async (req, res)=>{
    try{
        const {username, old_password, new_password} = req.body;
        if (!username || !old_password || !new_password){
            return res.status(400).json({success: false, error: 'missing parameters'})
        }
        const result = await changePassword(username, old_password, new_password);
        if (!result){
            return res.status(400).json({success: false, error: 'bad username or password'})
        }
        res.status(200).json({success: true, result: { message: 'Password updated' }});
    } catch(e){
        console.error(e);
        res.status(500).json({success: false, error: 'internal error'});
    }
})



module.exports = router;