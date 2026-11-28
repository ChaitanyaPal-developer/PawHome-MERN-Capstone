import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';

const email = process.argv[2]?.toLowerCase();
if (!email) {
  console.error('Usage: npm run make-admin -- email@example.com');
  process.exit(1);
}
await mongoose.connect(process.env.MONGO_URI);
const user = await User.findOneAndUpdate({ email }, { role: 'admin' }, { new: true });
if (!user) console.error('No user found with that email.');
else console.log(`${user.email} is now an admin.`);
await mongoose.disconnect();
