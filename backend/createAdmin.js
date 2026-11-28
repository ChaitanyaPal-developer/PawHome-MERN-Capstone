
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = 'admin@pawhome.com';
    const password = 'Chaitanya@2007';

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log('This email is already registered. Choose another email.');
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name: 'PawHome Admin',
      email,
      password: hashedPassword,
      role: 'admin'
    });

    console.log('Admin account created successfully!');
    console.log('Email:', email);
    console.log('Use the password you configured in this script.');
  } catch (error) {
    console.error('Admin creation failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
