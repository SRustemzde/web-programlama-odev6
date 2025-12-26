const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5001;
const JWT_SECRET = 'mekanbul_secret_key';

app.use(cors());
app.use(express.json());

// In-memory storage (for testing without MongoDB)
let users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@mekanbul.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  }
];

let venues = [
  {
    _id: '1',
    name: 'Trigo Fırın Kafe',
    rating: 4,
    address: 'Modern Evler, 3102. Sk. no 57/59, 32200 Merkez/Isparta',
    workingHours: 'Pazartesi - Pazar: 00:00 - 06:00\nPazartesi - Pazar: 14:00 - 00:00',
    menu: ['Çay', 'Kahve', 'Tatlı'],
    location: {
      lat: 37.4835952,
      lng: 28.9303529
    },
    reviews: [
      {
        user: 'aşy 22 Aralık 2025',
        comment: 'Çok pahalı',
        date: new Date()
      },
      {
        user: 'aşy 23 Aralık 2025',
        comment: 'phalı',
        date: new Date()
      }
    ]
  }
];

// JWT Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Admin Middleware
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
      role: 'user'
    };

    users.push(user);

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Venue Routes
app.get('/api/venues', (req, res) => {
  res.json(venues);
});

app.get('/api/venues/:id', (req, res) => {
  const venue = venues.find(v => v._id === req.params.id);
  if (!venue) {
    return res.status(404).json({ message: 'Venue not found' });
  }
  res.json(venue);
});

app.get('/api/venues/search/:name', (req, res) => {
  const searchTerm = req.params.name.toLowerCase();
  const filteredVenues = venues.filter(v =>
    v.name.toLowerCase().includes(searchTerm)
  );
  res.json(filteredVenues);
});

// Protected Routes
app.post('/api/venues/:id/review', authenticateToken, (req, res) => {
  const venue = venues.find(v => v._id === req.params.id);
  if (!venue) {
    return res.status(404).json({ message: 'Venue not found' });
  }

  const review = {
    user: req.user.name || req.user.email.split('@')[0],
    comment: req.body.comment,
    date: new Date()
  };

  venue.reviews.push(review);
  res.json(venue);
});

// Admin Routes
app.post('/api/admin/venues', authenticateToken, requireAdmin, (req, res) => {
  const newVenue = {
    _id: String(venues.length + 1),
    ...req.body,
    reviews: []
  };
  venues.push(newVenue);
  res.status(201).json(newVenue);
});

app.put('/api/admin/venues/:id', authenticateToken, requireAdmin, (req, res) => {
  const venueIndex = venues.findIndex(v => v._id === req.params.id);
  if (venueIndex === -1) {
    return res.status(404).json({ message: 'Venue not found' });
  }

  venues[venueIndex] = { ...venues[venueIndex], ...req.body };
  res.json(venues[venueIndex]);
});

app.delete('/api/admin/venues/:id', authenticateToken, requireAdmin, (req, res) => {
  const venueIndex = venues.findIndex(v => v._id === req.params.id);
  if (venueIndex === -1) {
    return res.status(404).json({ message: 'Venue not found' });
  }

  venues.splice(venueIndex, 1);
  res.json({ message: 'Venue deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Test server is running on port ${PORT}`);
  console.log('Default admin credentials: admin@mekanbul.com / admin123');
});