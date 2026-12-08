"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
exports.reportRouter = (0, express_1.Router)();
exports.reportRouter.get('/overview', auth_js_1.authenticate, (req, res) => {
    const totalFarmers = mockDb_js_1.db.farmers.length;
    const totalPlots = mockDb_js_1.db.plots.length;
    const totalAreaHa = mockDb_js_1.db.plots.reduce((acc, p) => acc + p.areaHa, 0);
    const totalBiomassTonnes = mockDb_js_1.db.biomassBatches.reduce((acc, b) => acc + b.netWeightKg, 0) / 1000;
    const totalScope3Reductions = mockDb_js_1.db.calculationRuns.reduce((acc, r) => acc + r.netReductionTco2e, 0);
    const activeDigesters = mockDb_js_1.db.biogasDigesters.filter(d => d.status === 'OPERATIONAL').length;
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
