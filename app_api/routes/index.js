const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

router.route('/trips').all(tripsController.tripsList);

// GET Method routes tripsFindByCode
router
    .route('/trips/:tripCode')
    .all(tripsController.tripsFindByCode);

module.exports = router;