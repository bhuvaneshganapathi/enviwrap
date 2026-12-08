"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
const validation_1 = require("@enviwrap/validation");
exports.reviewRouter = (0, express_1.Router)();
// GET all items needing review
exports.reviewRouter.get('/queue', auth_js_1.authenticate, (req, res) => {
    const pendingActivities = mockDb_js_1.db.activities.filter(a => a.reviewStatus === 'PENDING');
    return res.json({
        pendingActivities,
        totalPending: pendingActivities.length
    });
});
// SUBMIT a review decision
exports.reviewRouter.post('/decision', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'MRV_ANALYST', 'SOIL_SPECIALIST', 'AUDITOR']), (req, res) => {
    const parsed = validation_1.ReviewActionSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
    }
    const { entityType, entityId, status, comments } = parsed.data;
    if (entityType === 'ACTIVITY') {
        const act = mockDb_js_1.db.activities.find(a => a.id === entityId);
        if (!act)
            return res.status(404).json({ error: 'Activity record not found' });
        act.reviewStatus = status;
        return res.json({ success: true, activity: act });
    }
    return res.status(400).json({ error: 'Unsupported review entity' });
});
