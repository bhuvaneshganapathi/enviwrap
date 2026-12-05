import { Router, Response } from 'express';
import { db } from '../../shared/mockDb.js';
import { authenticate, AuthRequest, requireRoles } from '../../middleware/auth.js';
import { BiogasReadingSchema } from '@enviwrap/validation';

export const dairyRouter = Router();

dairyRouter.get('/digesters', authenticate, (req: AuthRequest, res: Response) => {
  return res.json(db.biogasDigesters);
});

dairyRouter.post(
  '/readings',
  authenticate,
  requireRoles(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'DAIRY_OPERATOR', 'FIELD_OFFICER']),
  (req: AuthRequest, res: Response) => {
    const parsed = BiogasReadingSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors[0].message });
    }

    const { digesterId, gasVolumeM3, methaneConcentrationPct } = parsed.data;
    const digester = db.biogasDigesters.find(d => d.id === digesterId);
    if (!digester) return res.status(404).json({ error: 'Digester not found' });

    digester.dailyGasProductionAvgM3 = Number(
      ((digester.dailyGasProductionAvgM3 * 0.7) + (gasVolumeM3 * 0.3)).toFixed(1)
    );
    digester.currentMethanePct = methaneConcentrationPct;

    return res.status(201).json({
      success: true,
      digester,
      reading: {
        gasVolumeM3,
        methaneConcentrationPct,
        timestamp: new Date().toISOString()
      }
    });
  }
);
