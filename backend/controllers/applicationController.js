import Pet from '../models/Pet.js';
import Application from '../models/Application.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const applyForPet = asyncHandler(async (req, res) => {
  const pet = await Pet.findById(req.body.petId);
  if (!pet || pet.status !== 'available') return res.status(404).json({ message: 'This pet is not available.' });
  if (pet.shelter.equals(req.user._id)) return res.status(400).json({ message: 'A shelter cannot apply for its own pet.' });
  const application = await Application.create({
    adopter: req.user._id, pet: pet._id, shelter: pet.shelter, message: req.body.message || ''
  });
  res.status(201).json({ application });
});

export const myApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ adopter: req.user._id })
    .populate('pet').populate('shelter', 'name email').sort({ createdAt: -1 });
  res.json({ applications });
});

export const shelterApplications = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' && req.query.shelterId ? { shelter: req.query.shelterId } : { shelter: req.user._id };
  const applications = await Application.find(filter)
    .populate('pet').populate('adopter', 'name email phone address').sort({ createdAt: -1 });
  res.json({ applications });
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['approved', 'rejected'].includes(status)) return res.status(400).json({ message: 'Status must be approved or rejected.' });
  const application = await Application.findById(req.params.id);
  if (!application) return res.status(404).json({ message: 'Application not found.' });
  if (req.user.role !== 'admin' && !application.shelter.equals(req.user._id)) return res.status(403).json({ message: 'You cannot manage this application.' });
  if (application.status !== 'pending') return res.status(409).json({ message: 'Only pending applications can be reviewed.' });
  application.status = status;
  await application.save();
  if (status === 'approved') {
    await Pet.findByIdAndUpdate(application.pet, { status: 'adopted' });
    await Application.updateMany({ pet: application.pet, _id: { $ne: application._id }, status: 'pending' }, { status: 'rejected' });
  }
  res.json({ application });
});
