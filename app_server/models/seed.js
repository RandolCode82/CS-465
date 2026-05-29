// Bring in the DB connetion and the Trip schema
const mongoose = require('./db');
const Trip = require('./travlr');

// Read seed data from the JSON file
var fs = require('fs');
var tripData = JSON.parse(fs.readFileSync('./app_server/data/trips.json', 'utf8'));

// Delete any recors, then insert seed data
const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(tripData);
};

// Close the MongoDB connection and exit
seedDB().then(async () => {
    await mongoose.connection.close();
    process.exit(0);
});