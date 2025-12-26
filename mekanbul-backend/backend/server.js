const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const venueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, default: 0 },
  address: { type: String, required: true },
  workingHours: { type: String, required: true },
  menu: [{ type: String }],
  location: {
    lat: Number,
    lng: Number
  },
  reviews: [{
    user: String,
    date: { type: Date, default: Date.now },
    comment: String
  }]
});

const Venue = mongoose.model('Venue', venueSchema);

app.get('/api/venues', async (req, res) => {
  try {
    const venues = await Venue.find();
    res.json(venues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/venues/:id', async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ message: 'Venue not found' });
    }
    res.json(venue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/venues/search/:name', async (req, res) => {
  try {
    const venues = await Venue.find({
      name: { $regex: req.params.name, $options: 'i' }
    });
    res.json(venues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/venues/:id/review', async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({ message: 'Venue not found' });
    }

    venue.reviews.push(req.body);
    await venue.save();
    res.json(venue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const seedData = async () => {
  await Venue.deleteOne({ name: 'Trigo Fırın Kafe' });

  const trigoVenue = new Venue({
    name: 'Trigo Fırın Kafe',
    rating: 4,
    address: 'Modern Evler, 3102. Sk. no 57/59, 32200 Merkez/Isparta',
    workingHours: 'Pazartesi - Pazar: 00:00 - 06:00-undefined\nPazartesi - Pazar: 14:00 - 00:00-undefined',
    menu: ['Çay', 'Kahve', 'Tatlı'],
    location: {
      lat: 37.4835952,
      lng: 28.9303529
    },
    reviews: [
      {
        user: 'aşy 22 Aralık 2025',
        comment: 'Çok pahalı'
      },
      {
        user: 'aşy 23 Aralık 2025',
        comment: 'phalı'
      }
    ]
  });
  await trigoVenue.save();
  console.log('Trigo Fırın Kafe data updated with new coordinates');
};

mongoose.connect('mongodb://localhost:27017/mekanbul')
.then(() => {
  console.log('Connected to MongoDB');
  seedData();
})
.catch((err) => console.log('MongoDB connection error:', err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});