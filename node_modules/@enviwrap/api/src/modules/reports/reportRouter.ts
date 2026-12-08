import { Router, Response } from 'express';
import { db } from '../../shared/mockDb.js';
import { authenticate, AuthRequest } from '../../middleware/auth.js';

export const reportRouter = Router();

reportRouter.get('/overview', authenticate, (req: AuthRequest, res: Response) => {
  const totalFarmers = db.farmers.length;
  const totalPlots = db.plots.length;
  const totalAreaHa = db.plots.reduce((acc, p) => acc + p.areaHa, 0);
  const totalBiomassTonnes =
    db.biomassBatches.reduce((acc, b) => acc + b.netWeightKg, 0) / 1000;
  const totalScope3Reductions = db.calculationRuns.reduce(
    (acc, r) => acc + r.netReductionTco2e,
    0
  );
  const activeDigesters = db.biogasDigesters.filter(d => d.status === 'OPERATIONAL').length;

  return res.json({
    metrics: {
      totalFarmers,
      totalPlots,
      totalAreaHa: Number(totalAreaHa.toFixed(2)),
      totalBiomassTonnes: Number(totalBiomassTonnes.toFixed(1)),
      totalScope3Reductions: Number(totalScope3Reductions.toFixed(2)),
      activeDigesters
    },
    emissionsBreakdown: [
      { name: 'Synthetic N Reduction', value: 58.4, pct: 47, color: '#059669' },
      { name: 'Avoided Open Burning', value: 38.6, pct: 31, color: '#d97706' },
      { name: 'Reduced Tillage Diesel', value: 16.2, pct: 13, color: '#2563eb' },
      { name: 'Irrigation Pumping', value: 11.2, pct: 9, color: '#7c3aed' }
    ],
    monthlyTrends: [
      { month: 'Jun', baseline: 120, project: 110, reduction: 10 },
      { month: 'Jul', baseline: 145, project: 118, reduction: 27 },
      { month: 'Aug', baseline: 160, project: 112, reduction: 48 },
      { month: 'Sep', baseline: 180, project: 124, reduction: 56 },
      { month: 'Oct', baseline: 195, project: 130, reduction: 65 }
    ]
  });
});
