// utility to create an admin user (run once)
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('../models/User');

async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await User.findOne({ email: 'admin@example.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }
  const hashed = await bcrypt.hash('password123', 10);
  const u = await User.create({ name: 'Admin', email: 'admin@example.com', password: hashed, role: 'admin' });
  console.log('Admin created:', u.email);
  process.exit(0);
}

createAdmin().catch(err => { console.error(err); process.exit(1); });
