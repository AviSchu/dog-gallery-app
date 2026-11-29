const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const response = await fetch(
            'https://dog.ceo/api/breeds/image/random/30'
        );

        const data = await response.json();

        if (data.status !== 'success') {
            throw new Error('Failed to get dogs');
        }

        return res.status(200).json({
            success: true,
            result: data.message
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

module.exports = router;