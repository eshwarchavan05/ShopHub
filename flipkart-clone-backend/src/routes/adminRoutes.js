const express = require('express');
const router = express.Router();

router.route('/')
    .get((req, res) => {
        res.status(200).json({
            status: 'success',
            message: 'Route not implemented yet'
        });
    });

module.exports = router;
