var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./app_server/data/trips.json', 'utf8'));

/* GET travel view */
const travel = (req, res) => { 
    res.render('travel', { title: 'Travlr Getaways', trips: trips });
};

const editTrip = (req, res) => {
    const tripid = req.params.tripid;
    const trip = trips[tripid];

    res.render('edit-travel', {
        title: 'Edit Trip',
        trip: trip,
        tripid: tripid
    });
}

const updateTrip = (req, res) => {
    const tripid = req.params.tripid;

    trips[tripid].name = req.body.name;
    trips[tripid].image = req.body.image;
    trips[tripid].description = req.body.description;

    // Save back to JSON file
    fs.writeFileSync('./app_server/data/trips.json', JSON.stringify(trips, null, 2));
    
    res.redirect('/travel');
};

module.exports = {
    travel,
    editTrip,
    updateTrip
};
