import Pet from '../models/Pet.js';
import Application from '../models/Application.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const listPets = asyncHandler(async (req, res) => {
  const { species, breed, minAge, maxAge, search, page = 1, limit = 12, status = 'available' } = req.query;
  const filter = {};
  if (status !== 'all') filter.status = status;
  if (species) filter.species = species;
  if (breed) filter.breed = { $regex: breed, $options: 'i' };
  if (minAge !== undefined || maxAge !== undefined) {
    filter.age = {};
    if (minAge !== undefined && minAge !== '') filter.age.$gte = Number(minAge);
    if (maxAge !== undefined && maxAge !== '') filter.age.$lte = Number(maxAge);
  }
  if (search) filter.$or = [{ name: { $regex: search, $options: 'i' } }, { breed: { $regex: search, $options: 'i' } }];
  const pageNum = Math.max(1, Number(page) || 1);
  const pageSize = Math.min(50, Math.max(1, Number(limit) || 12));
  const [pets, total] = await Promise.all([
    Pet.find(filter).populate('shelter', 'name address').sort({ createdAt: -1 }).skip((pageNum - 1) * pageSize).limit(pageSize),
    Pet.countDocuments(filter)
  ]);
  res.json({ pets, pagination: { page: pageNum, limit: pageSize, total, pages: Math.ceil(total / pageSize) } });
});

export const getPet = asyncHandler(async (req, res) => {
  const pet = await Pet.findById(req.params.id).populate('shelter', 'name address phone');
  if (!pet) return res.status(404).json({ message: 'Pet not found.' });
  res.json({ pet });
});

export const createPet = asyncHandler(async (req, res) => {
  const pet = await Pet.create({ ...req.body, shelter: req.user._id });
  res.status(201).json({ pet });
});

export const updatePet = asyncHandler(async (req, res) => {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return res.status(404).json({ message: 'Pet not found.' });
  if (req.user.role !== 'admin' && !pet.shelter.equals(req.user._id)) return res.status(403).json({ message: 'You can only edit your own shelter pets.' });
  const allowed = ['name', 'species', 'breed', 'age', 'gender', 'vaccinationStatus', 'description', 'photoUrl', 'status'];
  allowed.forEach(key => { if (req.body[key] !== undefined) pet[key] = req.body[key]; });
  await pet.save();
  res.json({ pet });
});

export const deletePet = asyncHandler(async (req, res) => {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return res.status(404).json({ message: 'Pet not found.' });
  if (req.user.role !== 'admin' && !pet.shelter.equals(req.user._id)) return res.status(403).json({ message: 'You can only delete your own shelter pets.' });
  const active = await Application.exists({ pet: pet._id, status: 'pending' });
  if (active) return res.status(409).json({ message: 'This pet has pending applications. Review them before deleting.' });
  await pet.deleteOne();
  res.json({ message: 'Pet deleted.' });
});
