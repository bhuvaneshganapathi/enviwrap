"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.plotRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
exports.plotRouter = (0, express_1.Router)();
exports.plotRouter.get('/', auth_js_1.authenticate, (req, res) => {
    const { farmerId } = req.query;
    let items = [...mockDb_js_1.db.plots];
    if (farmerId) {
        items = items.filter(p => p.farmerId === farmerId);
    }
    return res.json(items);
});
exports.plotRouter.get('/:id', auth_js_1.authenticate, (req, res) => {
    const plot = mockDb_js_1.db.plots.find(p => p.id === req.params.id);
    if (!plot)
        return res.status(404).json({ error: 'Plot not found' });
    const activities = mockDb_js_1.db.activities.filter(a => a.plotId === plot.id);
    const observations = mockDb_js_1.db.satelliteObservations.filter(s => s.plotId === plot.id);
    const samples = mockDb_js_1.db.socSamples.filter(s => s.plotId === plot.id);
    return res.json({
        plot,
        activities,
        satelliteObservations: observations,
        socSamples: samples
    });
});
exports.plotRouter.post('/', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'PROGRAMME_MGR', 'FIELD_MGR', 'FIELD_OFFICER', 'FARMER']), (req, res) => {
    let { farmerId, plotCode, cropSeason, currentCrop, coordinates, areaHa, cadastral } = req.body;
    // If logged in as farmer, auto-resolve farmer profile if not provided
    if (req.user?.role === 'FARMER' && !farmerId) {
        const match = mockDb_js_1.db.farmers.find(f => f.fullName.toLowerCase().includes(req.user.firstName.toLowerCase())) || mockDb_js_1.db.farmers[0];
        farmerId = match.id;
    }
    if (!farmerId || !coordinates) {
        return res.status(400).json({ error: 'Missing farmer ID or polygon coordinates' });
    }
    const farmer = mockDb_js_1.db.farmers.find(f => f.id === farmerId) || mockDb_js_1.db.farmers[0];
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
        status: 'ACTIVE',
        assignedOfficerId: req.user.id,
        boundary: {
            type: 'Polygon',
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
    mockDb_js_1.db.plots.unshift(newPlot);
    mockDb_js_1.db.persist();
    return res.status(201).json(newPlot);
});
