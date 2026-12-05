import { Router } from 'express';
import { db } from '../../shared/mockDb.js';
import { verifyPhotoGeofenceAndAi, analyzePracticeWithAi } from './geofenceAiService.js';

export const geofenceAiRouter = Router();

// Run on-demand AI Geofence Verification for any photo and plot
geofenceAiRouter.post('/geofence-check', (req, res) => {
  const { photoCoords, plotId, fileName, declaredPractice } = req.body;

  if (!photoCoords || !Array.isArray(photoCoords) || photoCoords.length !== 2) {
    return res.status(400).json({ error: 'Valid photoCoords [longitude, latitude] are required.' });
  }

  const plots = db.plots;
  const plot = plots.find((p: any) => p.id === plotId) || plots[0];

  if (!plot) {
    return res.status(404).json({ error: 'Specified plot not found for geofence verification.' });
  }

  const result = verifyPhotoGeofenceAndAi(
    [Number(photoCoords[0]), Number(photoCoords[1])],
    plot,
    fileName || 'field_capture.jpg',
    declaredPractice
  );

  return res.json(result);
});

// Classify practice image visually with AI
geofenceAiRouter.post('/ai-classify', (req, res) => {
  const { fileName, declaredPractice } = req.body;
  const analysis = analyzePracticeWithAi(fileName || 'practice_image.jpg', declaredPractice);
  return res.json(analysis);
});
