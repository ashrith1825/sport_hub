require('dotenv').config();
const mongoose = require('mongoose');
require('./app_api/models/event');
const Event = mongoose.model('Event');

const buildGeoJSON = (lat, lng) => ({ type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] });

(async () => {
  try {
    const dbURI = process.env.MONGO_URI;
    if (!dbURI) throw new Error('❌ No MONGO_URI in .env');
  await mongoose.connect(dbURI);
    console.log('✅ Connected to MongoDB');

    await Event.deleteMany({});
    console.log('🗑 Cleared old events');

    await Event.create([
      {
        eventName: 'City 5K Fun Run',
        eventAddress: 'Central Park, Main City',
        hosters: ['City Sports Org'],
        facilities: ['Parking', 'First Aid', 'Refreshments'],
        rating: 4,
        coords: buildGeoJSON(40.7812, -73.9665),
        openingTimes: [
          { days: 'Saturday', opening: '07:00', closing: '12:00', closed: false },
          { days: 'Sunday', closed: true }
        ],
        reviews: [
          { author: 'Jordan', rating: 5, reviewText: 'Great community event!' },
          { author: 'Taylor', rating: 3, reviewText: 'Fun but crowded.' }
        ]
      },
      {
        eventName: 'Weekend Basketball League',
        eventAddress: 'Downtown Sports Complex',
        hosters: ['Downtown Athletics'],
        facilities: ['Indoor Courts', 'Locker Rooms'],
        rating: 5,
        coords: buildGeoJSON(34.0522, -118.2437),
        openingTimes: [
          { days: 'Sat-Sun', opening: '09:00', closing: '18:00', closed: false }
        ],
        reviews: [
          { author: 'Alex', rating: 4, reviewText: 'Well organized matches.' }
        ]
      }
    ]);

    console.log('🌱 Seed complete');
  } catch (err) {
    console.error('❌ Seed error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected');
  }
})();
    