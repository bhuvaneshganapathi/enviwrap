import { Router, Response } from 'express';
import { db } from '../../shared/mockDb.js';
import { authenticate, AuthRequest, requireRoles } from '../../middleware/auth.js';
import { CreatePlotSchema } from '@enviwrap/validation';

export const plotRouter = Router();

plotRouter.get('/', authenticate, (req: AuthRequest, res: Response) => {
  const { farmerId } = req.query;
  let items = [...db.plots];
  if (farmerId) {
    items = items.filter(p => p.farmerId === farmerId);
  }
  return res.json(items);
});

plotRouter.get('/:id', authenticate, (req: AuthRequest, res: Response) => {
  const plot = db.plots.find(p => p.id === req.params.id);
  if (!plot) return res.status(404).json({ error: 'Plot not found' });

  const activities = db.activities.filter(a => a.plotId === plot.id);
  const observations = db.satelliteObservations.filter(s => s.plotId === plot.id);
  const samples = db.socSamples.filter(s => s.plotId === plot.id);

  return res.json({
    plot,
    activities,
    satelliteObservations: observations,
    socSamples: samples
  });
});

plotRouter.post(
  '/',
  authenticate,
  requireRoles(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'PROGRAMME_MGR', 'FIELD_MGR', 'FIELD_OFFICER', 'FARMER']),
  (req: AuthRequest, res: Response) => {
    let { farmerId, plotCode, cropSeason, currentCrop, coordinates, areaHa, cadastral } = req.body;

    // If logged in as farmer, auto-resolve farmer profile if not provided
    if (req.user?.role === 'FARMER' && !farmerId) {
      const match = db.farmers.find(f => f.fullName.toLowerCase().includes(req.user!.firstName.toLowerCase())) || db.farmers[0];
      farmerId = match.id;
    }

    if (!farmerId || !coordinates) {
      return res.status(400).json({ error: 'Missing farmer ID or polygon coordinates' });
    }

    const farmer = db.farmers.find(f => f.id === farmerId) || db.farmers[0];
    const generatedCode = plotCode || `PLT-CBE-ANR-${Date.now().toString().slice(-4)}`;

    const newPlot = {
      id: `plot-${Date.now()}`,
      farmId: 'farm-001',
      farmerId: farmer.id,
      farmerName: farmer.fullName,
      plotCode: generatedCode,
      areaHa: Number(areaHa) > 0 ? Number(areaHa) : 1.65,
      cropSeason: cropSeason || '2026 Kharif',
      currentCrop: currentCrop || 'Cotton (MCU-5)',
      status: 'ACTIVE' as const,
      assignedOfficerId: req.user!.id,
      boundary: {
        type: 'Polygon' as const,
        coordinates
      },
      cadastral: cadastral || {
        pattaNumber: '1428',
        surveyNumber: 'SF No. 184/1A',
        district: 'Coimbatore',
        taluk: 'Annur Taluk',
        revenueVillage: 'Annur',
        wardNumber: 'Ward 08',
        blockNumber: 'Block 04',
        panchayatOrMunicipality: 'Annur Town Panchayat',
        assemblyConstituency: 'No. 112 - Avanashi (SC)',
        parliamentaryConstituency: 'Nilgiris (SC) / Coimbatore',
        subRegistrarOffice: 'Annur SRO',
        addressText: 'SF No 184/1A, Karumathampatti Road, Annur, Coimbatore - 641653',
        landmark: 'Near Annur Manniswarar Temple'
      }
    };

    db.plots.unshift(newPlot);
    db.persist();
    return res.status(201).json(newPlot);
  }
);
