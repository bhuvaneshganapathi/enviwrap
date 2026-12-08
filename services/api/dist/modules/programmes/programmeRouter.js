"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.programmeRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
exports.programmeRouter = (0, express_1.Router)();
// GET all programmes with filtering
exports.programmeRouter.get('/', auth_js_1.authenticate, (req, res) => {
    const { vertical, status } = req.query;
    let items = [...mockDb_js_1.db.programmes];
    if (vertical) {
        items = items.filter(p => p.vertical === vertical);
    }
    if (status) {
        items = items.filter(p => p.status === status);
    }
    return res.json(items);
});
// GET single programme
exports.programmeRouter.get('/:id', auth_js_1.authenticate, (req, res) => {
    const item = mockDb_js_1.db.programmes.find(p => p.id === req.params.id);
    if (!item)
        return res.status(404).json({ error: 'Programme not found' });
    return res.json(item);
});
// CREATE programme
exports.programmeRouter.post('/', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'PROGRAMME_MGR']), (req, res) => {
    const { name, vertical, startDate, targetMetric, targetValue } = req.body;
    if (!name || !vertical || !startDate || !targetValue) {
        return res.status(400).json({ error: 'Missing mandatory fields' });
    }
    const newProg = {
        id: `prg-${Date.now()}`,
        orgId: req.user.orgId,
        name,
        vertical,
        startDate,
        status: 'ACTIVE',
        targetMetric: targetMetric || 'tCO2e reduction',
        targetValue: Number(targetValue),
        currentValue: 0,
        enrolledFarmersCount: 0,
        enrolledAreaHa: 0,
        createdAt: new Date().toISOString()
    };
    mockDb_js_1.db.programmes.unshift(newProg);
    return res.status(201).json(newProg);
});
