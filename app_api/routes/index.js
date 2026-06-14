const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// GET all trips
router.route('/trips')
router.get('/trips', tripsController.tripsList);

// POST add a trip
router.post('/trips', tripsController.tripsAddTrip);

// GET one trip by code

router.get('/trips/:tripsCode', tripsController.tripsFindByCode);

// PUT Method routes tripsUpdateTrip
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);

module.exports = router;