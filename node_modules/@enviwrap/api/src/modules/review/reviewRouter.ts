import { Router, Response } from 'express';
import { db } from '../../shared/mockDb.js';
import { authenticate, AuthRequest, requireRoles } from '../../middleware/auth.js';
import { ReviewActionSchema } from '@enviwrap/validation';

export const reviewRouter = Router();

// GET all items needing review
reviewRouter.get('/queue', authenticate, (req: AuthRequest, res: Response) => {
  const pendingActivities = db.activities.filter(a => a.reviewStatus === 'PENDING');
  return res.json({
    pendingActivities,
    totalPending: pendingActivities.length
  });
});

// SUBMIT a review decision
reviewRouter.post(
  '/decision',
  authenticate,
  requireRoles(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'MRV_ANALYST', 'SOIL_SPECIALIST', 'AUDITOR']),
  (req: AuthRequest, res: Response) => {
    const parsed = ReviewActionSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors[0].message });
    }

    const { entityType, entityId, status, comments } = parsed.data;

    if (entityType === 'ACTIVITY') {
      const act = db.activities.find(a => a.id === entityId);
      if (!act) return res.status(404).json({ error: 'Activity record not found' });
      act.reviewStatus = status;
      return res.json({ success: true, activity: act });
    }

    return res.status(400).json({ error: 'Unsupported review entity' });
  }
);
