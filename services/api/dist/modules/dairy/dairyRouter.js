"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dairyRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
const validation_1 = require("@enviwrap/validation");
exports.dairyRouter = (0, express_1.Router)();
exports.dairyRouter.get('/digesters', auth_js_1.authenticate, (req, res) => {
    return res.json(mockDb_js_1.db.biogasDigesters);
});
exports.dairyRouter.post('/readings', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'DAIRY_OPERATOR', 'FIELD_OFFICER']), (req, res) => {
    const parsed = validation_1.BiogasReadingSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
    }
    const { digesterId, gasVolumeM3, methaneConcentrationPct } = parsed.data;
    const digester = mockDb_js_1.db.biogasDigesters.find(d => d.id === digesterId);
    if (!digester)
        return res.status(404).json({ error: 'Digester not found' });
    digester.dailyGasProductionAvgM3 = Number(((digester.dailyGasProductionAvgM3 * 0.7) + (gasVolumeM3 * 0.3)).toFixed(1));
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
});
