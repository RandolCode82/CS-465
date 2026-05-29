var express = require('express');
var router = express.Router();

const ctrlMain = require('../controllers/main');
const ctrlTravel = require('../controllers/travel');

/* GET home page. */
router.get('/', ctrlMain.index);

/* GET travel page. */
router.get('/travel', ctrlTravel.travel);

router.get('/travel/edit/:tripid', ctrlTravel.editTrip);
router.post('/travel/update/:tripid', ctrlTravel.updateTrip);

module.exports = router;
