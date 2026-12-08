"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.biomassRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
const validation_1 = require("@enviwrap/validation");
exports.biomassRouter = (0, express_1.Router)();
exports.biomassRouter.get('/batches', auth_js_1.authenticate, (req, res) => {
    return res.json(mockDb_js_1.db.biomassBatches);
});
exports.biomassRouter.post('/batches', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'BIOMASS_OPERATOR', 'FIELD_OFFICER']), (req, res) => {
    const parsed = validation_1.BiomassBatchSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
    }
    const { supplierName, feedstockType, grossWeightKg, tareWeightKg, moisturePct, ashPct } = parsed.data;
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
        status: 'COLLECTED',
        avoidedBurningTco2e
    };
    mockDb_js_1.db.biomassBatches.unshift(newBatch);
    return res.status(201).json(newBatch);
});
