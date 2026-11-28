import { Router } from 'express';
import { shelterAnalytics } from '../controllers/analyticsController.js';
import { protect } from '../middleware/authMiddleware.js';
import { allowRoles } from '../middleware/roleMiddleware.js';
const router = Router();
router.get('/shelter', protect, allowRoles('shelter', 'admin'), shelterAnalytics);
export default router;
