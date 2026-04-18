const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@gmail.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@gmail.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created');
    } else {
        console.log('Admin user already exists');
    }

    // Check if staff exists
    const staffExists = await User.findOne({ email: 'staff@gmail.com' });
    if (!staffExists) {
      await User.create({
        name: 'Staff User',
        email: 'staff@gmail.com',
        password: 'staff123',
        role: 'staff'
      });
      console.log('Staff user created');
    } else {
        console.log('Staff user already exists');
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
