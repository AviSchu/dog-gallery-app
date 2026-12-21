const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');

const favoritesRouter = require('./routes/favorites');
const usersRouter = require('./routes/users');
const dogsRouter = require('./routes/dogs');
const authRouter = require('./routes/auth.js');


const app = express();

app.use(cors());
app.use(express.json());

app.use('/favorites', favoritesRouter);
app.use('/users', usersRouter);
app.use('/dogs', dogsRouter);
app.use('/auth', authRouter);

const mongoUrl = process.env.MONGO_URL;
mongoose.connect(mongoUrl)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err);
    });
