import Pet from '../models/Pet.js';
import Application from '../models/Application.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const shelterAnalytics = asyncHandler(async (req, res) => {
  const shelterId = req.user._id;
  const [petCounts, monthlyAdoptions, applicationCounts] = await Promise.all([
    Pet.aggregate([{ $match: { shelter: shelterId } }, { $group: { _id: '$species', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Application.aggregate([
      { $match: { shelter: shelterId, status: 'approved' } },
      { $group: { _id: { year: { $year: '$updatedAt' }, month: { $month: '$updatedAt' } }, adoptions: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]),
    Application.aggregate([{ $match: { shelter: shelterId } }, { $group: { _id: '$status', count: { $sum: 1 } } }])
  ]);
  res.json({ petCounts, monthlyAdoptions, applicationCounts });
});
