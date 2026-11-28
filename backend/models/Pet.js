import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  species: { type: String, required: true, enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'] },
  breed: { type: String, required: true, trim: true, maxlength: 80 },
  age: { type: Number, required: true, min: 0, max: 50 },
  gender: { type: String, enum: ['Male', 'Female', 'Unknown'], default: 'Unknown' },
  vaccinationStatus: { type: String, enum: ['Vaccinated', 'Not vaccinated', 'Partially vaccinated', 'Unknown'], default: 'Unknown' },
  description: { type: String, trim: true, maxlength: 1500, default: '' },
  photoUrl: { type: String, trim: true, default: '' },
  shelter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  status: { type: String, enum: ['available', 'adopted'], default: 'available', index: true }
}, { timestamps: true });

petSchema.index({ species: 1, breed: 1, age: 1, status: 1 });
export default mongoose.model('Pet', petSchema);
