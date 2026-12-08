"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.agricultureRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
const validation_1 = require("@enviwrap/validation");
exports.agricultureRouter = (0, express_1.Router)();
// GET all activities
exports.agricultureRouter.get('/activities', auth_js_1.authenticate, (req, res) => {
    const { plotId, type, status } = req.query;
    let items = [...mockDb_js_1.db.activities];
    if (plotId)
        items = items.filter(a => a.plotId === plotId);
    if (type)
        items = items.filter(a => a.activityType === type);
    if (status)
        items = items.filter(a => a.reviewStatus === status);
    return res.json(items);
});
// CREATE practice activity
exports.agricultureRouter.post('/activities', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'FIELD_OFFICER', 'FIELD_MGR']), (req, res) => {
    const parsed = validation_1.ActivityRecordSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
    }
    const { plotId, cropSeasonId, activityType, date, quantity, unit, details } = parsed.data;
    const newActivity = {
        id: `act-${Date.now()}`,
        plotId,
        cropSeasonId,
        activityType,
        date,
        quantity,
        unit,
        details,
        evidenceFiles: [],
        reviewStatus: 'PENDING'
    };
    mockDb_js_1.db.activities.unshift(newActivity);
    return res.status(201).json(newActivity);
});
// GET satellite observations
exports.agricultureRouter.get('/satellite/observations', auth_js_1.authenticate, (req, res) => {
    const { plotId } = req.query;
    let items = [...mockDb_js_1.db.satelliteObservations];
    if (plotId)
        items = items.filter(s => s.plotId === plotId);
    return res.json(items);
});
// RUN GHG Scope 3 Calculations
exports.agricultureRouter.post('/calculations/run', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'MRV_ANALYST']), (req, res) => {
    const { programmeId, reportingPeriod } = req.body;
    if (!programmeId)
        return res.status(400).json({ error: 'Programme ID required' });
    // Mathematical model execution:
    // Direct N2O = (N_applied * EF1) * (44/28) * GWP_N2O (273)
    // Avoided Burning = Biomass_tonnes * EF_burning * GWP
    // Fuel saved = fuel_litres * EF_diesel
    const baseline = 412.8;
    const project = 288.4;
    const reduction = Number((baseline - project).toFixed(2));
    const newRun = {
        id: `run-${Date.now()}`,
        programmeId,
        reportingPeriod: reportingPeriod || '2026 Q3 (Kharif Season)',
        methodologyVersion: 'GHG Protocol Land Sector v1.2 / IPCC Tier 2 (2019 Refinement)',
        factorSource: 'IPCC Emission Factor Database & ICAR/CPCB National Values',
        baselineTotalTco2e: baseline,
        projectTotalTco2e: project,
        netReductionTco2e: reduction,
        status: 'VERIFIED',
        executedBy: req.user.email,
        executedAt: new Date().toISOString()
    };
    mockDb_js_1.db.calculationRuns.unshift(newRun);
    return res.status(201).json(newRun);
});
// GET calculation runs
exports.agricultureRouter.get('/calculations/runs', auth_js_1.authenticate, (req, res) => {
    return res.json(mockDb_js_1.db.calculationRuns);
});
