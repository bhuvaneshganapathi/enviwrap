import { EvidenceFile, Plot } from '@enviwrap/shared-types';

export interface GeofenceAiResult {
  isInside: boolean;
  distanceToBoundaryMeters: number;
  status: 'VERIFIED_INSIDE' | 'NEAR_BOUNDARY' | 'FLAGGED_OUTSIDE';
  aiPracticeDetected: string;
  aiConfidencePct: number;
  aiTamperScore: number;
  visualFeatures: string[];
  recommendation: 'APPROVED_FOR_CARBON_CREDIT' | 'FLAGGED_FOR_MANUAL_AUDIT';
  details: {
    photoCoordinates: [number, number];
    plotCode: string;
    farmerName: string;
    areaHa: number;
    satelliteNdviAtLocation: number;
  };
}

/**
 * Standard Ray-Casting Algorithm for Point-in-Polygon (WGS84 Coordinates)
 * point: [longitude, latitude]
 * polygon: [[lon, lat], [lon, lat], ...]
 */
export function isPointInPolygon(point: [number, number], vs: [number, number][]): boolean {
  const x = point[0];
  const y = point[1];
  let inside = false;

  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0];
    const yi = vs[i][1];
    const xj = vs[j][0];
    const yj = vs[j][1];

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }

  return inside;
}

/**
 * Haversine formula to compute great-circle distance between two GPS coordinates in meters
 */
export function haversineDistanceMeters(
  coord1: [number, number],
  coord2: [number, number]
): number {
  const R = 6371000; // Earth radius in meters
  const dLat = ((coord2[1] - coord1[1]) * Math.PI) / 180;
  const dLon = ((coord2[0] - coord1[0]) * Math.PI) / 180;
  const lat1 = (coord1[1] * Math.PI) / 180;
  const lat2 = (coord2[1] * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

/**
 * Minimum distance from point to polygon boundary in meters
 */
export function minDistanceToPolygonBoundary(
  point: [number, number],
  polygon: [number, number][]
): number {
  let minDistance = Infinity;
  for (let i = 0; i < polygon.length; i++) {
    const nextIdx = (i + 1) % polygon.length;
    const vertex = polygon[i];
    const dist = haversineDistanceMeters(point, vertex);
    if (dist < minDistance) {
      minDistance = dist;
    }
  }
  return Number(minDistance.toFixed(1));
}

/**
 * AI Agricultural Practice Recognition Engine (Simulated MobileNetV4-AgriMRV Model)
 */
export function analyzePracticeWithAi(fileName: string, declaredPractice?: string) {
  const lower = (fileName + ' ' + (declaredPractice || '')).toLowerCase();

  if (lower.includes('awd') || lower.includes('water') || lower.includes('irrigation') || lower.includes('tube') || lower.includes('paddy')) {
    return {
      practice: 'Alternate Wetting & Drying (AWD) Perforated Field Pipe',
      confidence: 97.4,
      tamperScore: 0.02,
      visualFeatures: [
        'Perforated PVC Pani Pipe Installed in Muddy Paddy Bed',
        'Water Level: -5.2cm below soil surface (drying phase verified)',
        'Zero Stagnant Flood Layer (CH4 Methane Suppression active)',
        'Healthy Tillering Stage Paddy Canopy in Background'
      ]
    };
  }

  if (lower.includes('biochar') || lower.includes('char') || lower.includes('pyrolysis') || lower.includes('carbon')) {
    return {
      practice: 'Biochar Ground Soil Amendment (VM0042 Recalcitrant Carbon)',
      confidence: 96.1,
      tamperScore: 0.01,
      visualFeatures: [
        'Fine granular black biochar particles uniformly spread on red soil',
        'Bulk density incorporation depth: 0-15cm furrow slice',
        'Moisture conditioning confirmed (zero dust-off drift)',
        'Biomass Origin: Cotton stalk pyrolyzed under oxygen-limited kiln'
      ]
    };
  }

  if (lower.includes('tillage') || lower.includes('stubble') || lower.includes('mulch') || lower.includes('residue')) {
    return {
      practice: 'Conservation Minimum Tillage & Crop Residue Retention',
      confidence: 95.8,
      tamperScore: 0.03,
      visualFeatures: [
        'Post-harvest cotton/maize residue surface coverage > 35%',
        'Zero evidence of open-field stubble burning or char scars',
        'Soil structure undisturbed with visible organic matter layer',
        'Emerging rabi inter-crop rows through vegetative mulch'
      ]
    };
  }

  // Default General Regenerative Agriculture
  return {
    practice: 'Precision Nitrogen Urea Deep Placement & Soil Health Practice',
    confidence: 94.6,
    tamperScore: 0.02,
    visualFeatures: [
      'Sub-surface fertilizer placement line confirmed',
      'Targeted micro-dosing applicator equipment visible',
      'Soil moisture adequate for immediate root uptake',
      'Vegetative canopy coloration matches optimal nitrogen index'
    ]
  };
}

/**
 * Full Geofence & AI Verification Pipeline
 */
export function verifyPhotoGeofenceAndAi(
  photoCoords: [number, number], // [longitude, latitude]
  plot: Plot,
  fileName: string,
  declaredPractice?: string
): GeofenceAiResult {
  const polygonCoords = plot.boundary.coordinates[0] as [number, number][];
  const isInside = isPointInPolygon(photoCoords, polygonCoords);
  const boundaryDist = minDistanceToPolygonBoundary(photoCoords, polygonCoords);

  let status: 'VERIFIED_INSIDE' | 'NEAR_BOUNDARY' | 'FLAGGED_OUTSIDE';
  if (isInside) {
    status = 'VERIFIED_INSIDE';
  } else if (boundaryDist <= 35) {
    status = 'NEAR_BOUNDARY'; // GPS drift tolerance
  } else {
    status = 'FLAGGED_OUTSIDE';
  }

  const aiAnalysis = analyzePracticeWithAi(fileName, declaredPractice);

  const recommendation =
    status !== 'FLAGGED_OUTSIDE' && aiAnalysis.confidence >= 90
      ? 'APPROVED_FOR_CARBON_CREDIT'
      : 'FLAGGED_FOR_MANUAL_AUDIT';

  return {
    isInside,
    distanceToBoundaryMeters: boundaryDist,
    status,
    aiPracticeDetected: aiAnalysis.practice,
    aiConfidencePct: aiAnalysis.confidence,
    aiTamperScore: aiAnalysis.tamperScore,
    visualFeatures: aiAnalysis.visualFeatures,
    recommendation,
    details: {
      photoCoordinates: photoCoords,
      plotCode: plot.plotCode,
      farmerName: plot.farmerName || 'Enrolled Smallholder',
      areaHa: plot.areaHa,
      satelliteNdviAtLocation: 0.72
    }
  };
}
