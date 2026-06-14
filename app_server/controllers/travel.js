// GET /travel - list all trips using API
const travel = async (req, res) => {
    try {
        const response = await fetch('http://localhost:3000/api/trips');
        const trips = await response.json();
        
        let message = null;

        // Condition 1: API did not return an array
        if (!Array.isArray(trips)) {
            message = "API lookup error";
            trips = [];
        } 

        // Condition 2: API returned an empty array
        else if (trips.length === 0) {
            message = "No trips found";
        }

        res.render('travel', { 
            title: 'Travlr Getaways', 
            trips: trips,
            message: message
        });
    } catch (err) {
        res.status(500).json(err);
    }
};

// GET /travel/edit/:tripid - load one trip using API
const editTrip = async (req, res) => {
    try {
        const tripid = req.params.tripid;

        const response = await fetch(`http://localhost:3000/api/trips/${tripid}`);
        const trip = await response.json();

        res.render('edit-travel', { 
            title: 'Edit Trip', 
            trip: trip,
            tripid: tripid
        });
    } catch (err) {
        res.status(500).json(err);
    }
};

// POST /travel/update/:tripid - update trip using API
const updateTrip = async (req, res) => {
    try {
        const tripid = req.params.tripid;

        await fetch(`http://localhost:3000/api/trips/${tripid}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: req.body.name,
                image: req.body.image,
                description: req.body.description
            })
        });

        res.redirect('/travel');
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {
    travel,
    editTrip,
    updateTrip
};