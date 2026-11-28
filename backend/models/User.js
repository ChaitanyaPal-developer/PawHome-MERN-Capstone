import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, minlength: 8, select: false },
  role: { type: String, enum: ['adopter', 'shelter', 'admin'], default: 'adopter' },
  phone: { type: String, trim: true, maxlength: 25, default: '' },
  address: { type: String, trim: true, maxlength: 200, default: '' },
  refreshTokenHash: { type: String, select: false, default: null }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
