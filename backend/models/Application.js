import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  adopter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  pet: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true, index: true },
  shelter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  message: { type: String, trim: true, maxlength: 1200, default: '' },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
  appliedAt: { type: Date, default: Date.now }
}, { timestamps: true });

applicationSchema.index({ adopter: 1, pet: 1 }, { unique: true });
export default mongoose.model('Application', applicationSchema);
