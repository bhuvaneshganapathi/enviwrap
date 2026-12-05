import { Router, Response } from 'express';
import { db } from '../../shared/mockDb.js';
import { authenticate, AuthRequest, requireRoles } from '../../middleware/auth.js';
import { BiomassBatchSchema } from '@enviwrap/validation';

export const biomassRouter = Router();

biomassRouter.get('/batches', authenticate, (req: AuthRequest, res: Response) => {
  return res.json(db.biomassBatches);
});

biomassRouter.post(
  '/batches',
  authenticate,
  requireRoles(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'BIOMASS_OPERATOR', 'FIELD_OFFICER']),
  (req: AuthRequest, res: Response) => {
    const parsed = BiomassBatchSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.errors[0].message });
    }

    const { supplierName, feedstockType, grossWeightKg, tareWeightKg, moisturePct, ashPct } =
      parsed.data;
    const netWeightKg = grossWeightKg - tareWeightKg;

    // Avoided burning factor: ~1.48 tCO2e per tonne of dry agricultural residue diverted from open burning
    const dryTonnes = (netWeightKg / 1000) * (1 - moisturePct / 100);
    const avoidedBurningTco2e = Number((dryTonnes * 1.48).toFixed(2));

    const newBatch = {
      id: `bch-${Date.now()}`,
      batchNumber: `BIO-TN-${Math.floor(1000 + Math.random() * 9000)}`,
      supplierName,
      feedstockType,
      grossWeightKg,
      tareWeightKg,
      netWeightKg,
      moisturePct,
      ashPct,
      collectionDate: new Date().toISOString(),
      status: 'COLLECTED' as const,
      avoidedBurningTco2e
    };

    db.biomassBatches.unshift(newBatch);
    return res.status(201).json(newBatch);
  }
);
