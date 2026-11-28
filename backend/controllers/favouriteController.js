import Favourite from '../models/Favourite.js';
import Pet from '../models/Pet.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const listFavourites = asyncHandler(async (req, res) => {
  const favourites = await Favourite.find({ user: req.user._id }).populate({ path: 'pet', populate: { path: 'shelter', select: 'name' } }).sort({ createdAt: -1 });
  res.json({ favourites });
});
export const addFavourite = asyncHandler(async (req, res) => {
  const pet = await Pet.findById(req.params.petId);
  if (!pet) return res.status(404).json({ message: 'Pet not found.' });
  await Favourite.updateOne({ user: req.user._id, pet: pet._id }, { $setOnInsert: { user: req.user._id, pet: pet._id } }, { upsert: true });
  res.status(201).json({ message: 'Added to favourites.' });
});
export const removeFavourite = asyncHandler(async (req, res) => {
  await Favourite.deleteOne({ user: req.user._id, pet: req.params.petId });
  res.json({ message: 'Removed from favourites.' });
});
