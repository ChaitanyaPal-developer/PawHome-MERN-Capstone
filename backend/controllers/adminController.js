import User from '../models/User.js';
import Pet from '../models/Pet.js';
import Application from '../models/Application.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const overview = asyncHandler(async (req, res) => {
  const [users, pets, applications, adoptionStats] = await Promise.all([
    User.countDocuments(), Pet.countDocuments(), Application.countDocuments(),
    Application.aggregate([{ $match: { status: 'approved' } }, { $group: { _id: null, total: { $sum: 1 } } }])
  ]);
  res.json({ totals: { users, pets, applications, adoptions: adoptionStats[0]?.total || 0 } });
});
export const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('name email role createdAt').sort({ createdAt: -1 }).limit(300);
  res.json({ users });
});
export const updateUserRole = asyncHandler(async (req, res) => {
  if (!['adopter', 'shelter', 'admin'].includes(req.body.role)) return res.status(400).json({ message: 'Invalid role.' });
  if (req.params.id === req.user.id) return res.status(400).json({ message: 'You cannot change your own role.' });
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true, runValidators: true }).select('name email role');
  if (!user) return res.status(404).json({ message: 'User not found.' });
  res.json({ user });
});
