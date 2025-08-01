// backend/WasteTrack.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/WasteTrack', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB error:', err));

// =================== SCHEMAS ===================

// Business Users
const BusinessUser = mongoose.model('business', new mongoose.Schema({
  businessName: String,
  email: String,
  password: String
}));

// Pickup Requests
const Pickup = mongoose.model('pickup', new mongoose.Schema({
  userName: { type: String, required: true },

  userId: { type: String, required: true },
  wasteType: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  volume: { type: String, required: true },
  address: { type: String, required: true },   // ✅ New
  contact: { type: String, required: true },   // ✅ New
  status: { type: String, default: 'Pending' } // Pending, Accepted, Declined
}));


// =================== ROUTES ===================

/* ========== BUSINESS ROUTES ========== */

// Registration
app.post('/user/register', async (req, res) => {
  const { businessName, email, password } = req.body;
  try {
    const existing = await BusinessUser.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const user = await BusinessUser.create({ businessName, email, password });
    res.status(201).json({ message: 'Business registered successfully', userId: user._id });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
app.post('/user/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await BusinessUser.findOne({ email, password });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    res.status(200).json({ message: 'Login successful', userId: user._id });
  } catch {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Schedule pickup
app.post('/pickup', async (req, res) => {
  const {
    userId,
    userName, // ✅ this must be included
    wasteType,
    date,
    time,
    volume,
    address,
    contact
  } = req.body;

  if (!userId || !userName || !wasteType || !date || !time || !volume || !address || !contact) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const pickup = await Pickup.create({
    userId,
    userName,
    wasteType,
    date,
    time,
    volume,
    address,
    contact
  });

  res.status(201).json({ message: 'Pickup request created', pickup });
});



// View pickups by user
app.get('/pickup/:userId', async (req, res) => {
  try {
    const pickups = await Pickup.find({ userId: req.params.userId });
    res.json(pickups);
  } catch {
    res.status(500).json({ error: 'Failed to fetch pickups' });
  }
});

/* ========== ADMIN ROUTES ========== */

// Admin Schema
const Admin = mongoose.model('admin', new mongoose.Schema({
  email: String,
  password: String
}));

// Admin Login Route
app.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email, password });
    if (!admin) return res.status(401).json({ error: 'Invalid admin credentials' });

    res.status(200).json({ message: 'Admin login successful', adminId: admin._id });
  } catch {
    res.status(500).json({ error: 'Admin login failed' });
  }
});

// Admin fetch all pickups
app.get('/admin/pickups', async (req, res) => {
  try {
    const pickups = await Pickup.find();
    res.json(pickups);
  } catch {
    res.status(500).json({ error: 'Failed to fetch all pickups' });
  }
});

// Admin approve/decline pickup
app.put('/admin/pickup/:id', async (req, res) => {
  const { status } = req.body;

  try {
    if (!['Accepted', 'Declined', 'Completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const updated = await Pickup.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: 'Pickup not found' });

    res.json({ message: `Pickup ${status.toLowerCase()}`, pickup: updated });
  } catch {
    res.status(500).json({ error: 'Failed to update pickup status' });
  }
});

// =================== SERVER START ===================
app.listen(9000, () => {
  console.log('🚀 WasteTrack backend running on port 9000');
});
