import { Router, Response } from 'express';
import { db } from '../../shared/mockDb.js';
import { authenticate, AuthRequest, requireRoles } from '../../middleware/auth.js';

export const programmeRouter = Router();

// GET all programmes with filtering
programmeRouter.get('/', authenticate, (req: AuthRequest, res: Response) => {
  const { vertical, status } = req.query;
  let items = [...db.programmes];

  if (vertical) {
    items = items.filter(p => p.vertical === vertical);
  }
  if (status) {
    items = items.filter(p => p.status === status);
  }

  return res.json(items);
});

// GET single programme
programmeRouter.get('/:id', authenticate, (req: AuthRequest, res: Response) => {
  const item = db.programmes.find(p => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Programme not found' });
  return res.json(item);
});

// CREATE programme
programmeRouter.post(
  '/',
  authenticate,
  requireRoles(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'PROGRAMME_MGR']),
  (req: AuthRequest, res: Response) => {
    const { name, vertical, startDate, targetMetric, targetValue } = req.body;
    if (!name || !vertical || !startDate || !targetValue) {
      return res.status(400).json({ error: 'Missing mandatory fields' });
    }

    const newProg = {
      id: `prg-${Date.now()}`,
      orgId: req.user!.orgId,
      name,
      vertical,
      startDate,
      status: 'ACTIVE' as const,
      targetMetric: targetMetric || 'tCO2e reduction',
      targetValue: Number(targetValue),
      currentValue: 0,
      enrolledFarmersCount: 0,
      enrolledAreaHa: 0,
      createdAt: new Date().toISOString()
    };

    db.programmes.unshift(newProg);
    return res.status(201).json(newProg);
  }
);
