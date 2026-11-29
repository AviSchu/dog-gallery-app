const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const response = await fetch(
            'https://dog.ceo/api/breeds/image/random/30'
        );
        const data = await response.json();
        if (!response.ok || data.status !== 'success') {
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

router.get('/breeds', async (req, res) => {
    try {
        const response = await fetch(
            'https://dog.ceo/api/breeds/list/all'
        );

        const data = await response.json();

        if (!response.ok || data.status !== 'success') {
            throw new Error('Failed to get breeds');
        }

        const breeds = Object.keys(data.message);

        return res.status(200).json({
            success: true,
            result: breeds
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get('/:breed', async (req, res) => {
    try {
        const { breed } = req.params;

        const response = await fetch(
            `https://dog.ceo/api/breed/${encodeURIComponent(breed)}/images/random/30`
        );

        const data = await response.json();

        if (!response.ok || data.status !== 'success') {
            return res.status(404).json({
                success: false,
                error: 'Breed not found'
            });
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
