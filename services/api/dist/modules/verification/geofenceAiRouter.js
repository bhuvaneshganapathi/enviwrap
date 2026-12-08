"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.geofenceAiRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const geofenceAiService_js_1 = require("./geofenceAiService.js");
exports.geofenceAiRouter = (0, express_1.Router)();
// Run on-demand AI Geofence Verification for any photo and plot
exports.geofenceAiRouter.post('/geofence-check', (req, res) => {
    const { photoCoords, plotId, fileName, declaredPractice } = req.body;
    if (!photoCoords || !Array.isArray(photoCoords) || photoCoords.length !== 2) {
        return res.status(400).json({ error: 'Valid photoCoords [longitude, latitude] are required.' });
    }
    const plots = mockDb_js_1.db.plots;
    const plot = plots.find((p) => p.id === plotId) || plots[0];
    if (!plot) {
        return res.status(404).json({ error: 'Specified plot not found for geofence verification.' });
    }
    const result = (0, geofenceAiService_js_1.verifyPhotoGeofenceAndAi)([Number(photoCoords[0]), Number(photoCoords[1])], plot, fileName || 'field_capture.jpg', declaredPractice);
    return res.json(result);
});
// Classify practice image visually with AI
exports.geofenceAiRouter.post('/ai-classify', (req, res) => {
    const { fileName, declaredPractice } = req.body;
    const analysis = (0, geofenceAiService_js_1.analyzePracticeWithAi)(fileName || 'practice_image.jpg', declaredPractice);
    return res.json(analysis);
});
