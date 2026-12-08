"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remoteSensingRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
const shared_types_1 = require("@enviwrap/shared-types");
exports.remoteSensingRouter = (0, express_1.Router)();
// GET all 14 remote sensing indices for a specific plot
exports.remoteSensingRouter.get('/indices', auth_js_1.authenticate, (req, res) => {
    const { plotId } = req.query;
    const targetPlotId = plotId || (mockDb_js_1.db.plots[0]?.id ?? 'plot-001');
    // Realistic multispectral Sentinel-2 band profile tailored by plot
    let bands = {
        blue: 0.042,
        green: 0.078,
        red: 0.065,
        redEdge1: 0.125,
        redEdge2: 0.245,
        redEdge3: 0.320,
        nir: 0.410,
        redEdge4: 0.425,
        swir1: 0.185,
        swir2: 0.095,
        canopyTempC: 30.2,
        tempWetC: 24.5,
        tempDryC: 37.0,
        vci: 0.74,
        tci: 0.68
    };
    if (targetPlotId === 'plot-002') {
        bands = {
            blue: 0.038,
            green: 0.082,
            red: 0.052,
            redEdge1: 0.148,
            redEdge2: 0.285,
            redEdge3: 0.360,
            nir: 0.465,
            redEdge4: 0.480,
            swir1: 0.165,
            swir2: 0.085,
            canopyTempC: 28.4,
            tempWetC: 24.0,
            tempDryC: 36.5,
            vci: 0.82,
            tci: 0.76
        };
    }
    else if (targetPlotId === 'plot-003') {
        bands = {
            blue: 0.045,
            green: 0.072,
            red: 0.075,
            redEdge1: 0.115,
            redEdge2: 0.210,
            redEdge3: 0.290,
            nir: 0.380,
            redEdge4: 0.395,
            swir1: 0.198,
            swir2: 0.112,
            canopyTempC: 31.8,
            tempWetC: 25.0,
            tempDryC: 37.5,
            vci: 0.68,
            tci: 0.62
        };
    }
    const indices = (0, shared_types_1.calculateAllRemoteSensingIndices)(bands);
    return res.json({
        plotId: targetPlotId,
        acquisitionDate: '2026-08-14',
        satelliteProvider: 'COPERNICUS_SENTINEL_2B',
        cloudCoverPct: 1.2,
        resolutionMeters: 10,
        bands,
        indices
    });
});
// POST calculate 14 indices dynamically from arbitrary bands
exports.remoteSensingRouter.post('/calculate', auth_js_1.authenticate, (req, res) => {
    const bands = req.body;
    if (!bands || typeof bands.nir !== 'number' || typeof bands.red !== 'number') {
        return res.status(400).json({ error: 'Valid multispectral band numbers required (nir, red, etc.)' });
    }
    const indices = (0, shared_types_1.calculateAllRemoteSensingIndices)(bands);
    return res.json({ indices, bands });
});
// GET all ground land test reports (soil, water, yield)
exports.remoteSensingRouter.get('/land-reports', auth_js_1.authenticate, (req, res) => {
    const { plotId, farmerId } = req.query;
    let reports = [...mockDb_js_1.db.landTestReports];
    if (plotId) {
        reports = reports.filter(r => r.plotId === plotId);
    }
    if (farmerId) {
        reports = reports.filter(r => r.farmerId === farmerId);
    }
    // If user is a farmer, only return their own plots' reports
    if (req.user?.role === 'FARMER') {
        const matchingFarmer = mockDb_js_1.db.farmers.find(f => f.fullName.toLowerCase().includes(req.user.firstName.toLowerCase()));
        if (matchingFarmer) {
            reports = reports.filter(r => r.farmerId === matchingFarmer.id);
        }
    }
    return res.json(reports);
});
// POST new ground land test report
exports.remoteSensingRouter.post('/land-reports', auth_js_1.authenticate, (req, res) => {
    const { plotId, farmerId, soil, waterIrrigation, cropYield, fieldNotes } = req.body;
    if (!plotId || !soil || !waterIrrigation || !cropYield) {
        return res.status(400).json({ error: 'plotId, soil test, water test, and crop yield details are required.' });
    }
    const plot = mockDb_js_1.db.plots.find(p => p.id === plotId);
    const targetPlotCode = plot?.plotCode || `PLT-CBE-${Date.now().toString().slice(-4)}`;
    const targetFarmerId = farmerId || plot?.farmerId || 'frm-001';
    const targetFarmerName = plot?.farmerName || 'Ramasamy Gounder';
    const newReport = {
        id: `ltr-${Date.now()}`,
        plotId,
        plotCode: targetPlotCode,
        farmerId: targetFarmerId,
        farmerName: targetFarmerName,
        testDate: new Date().toISOString().split('T')[0],
        labOrOfficerName: `${req.user?.firstName || 'Field Officer'} (${req.user?.role || 'Staff'})`,
        soil: {
            nitrogenKgHa: Number(soil.nitrogenKgHa) || 220,
            phosphorusKgHa: Number(soil.phosphorusKgHa) || 30,
            potassiumKgHa: Number(soil.potassiumKgHa) || 180,
            ph: Number(soil.ph) || 7.2,
            electricalConductivityDsM: Number(soil.electricalConductivityDsM) || 0.4,
            organicCarbonPct: Number(soil.organicCarbonPct) || 0.6,
            bulkDensityGcm3: Number(soil.bulkDensityGcm3) || 1.25,
            soilMoisturePct: Number(soil.soilMoisturePct) || 20.0,
            soilTexture: soil.soilTexture || 'BLACK_COTTON',
            samplingDepthCm: Number(soil.samplingDepthCm) || 15
        },
        waterIrrigation: {
            source: waterIrrigation.source || 'BOREWELL',
            method: waterIrrigation.method || 'DRIP',
            frequencyDays: Number(waterIrrigation.frequencyDays) || 4,
            waterPh: Number(waterIrrigation.waterPh) || 7.4,
            salinityPpm: Number(waterIrrigation.salinityPpm) || 380,
            waterTableDepthM: Number(waterIrrigation.waterTableDepthM) || 22.0,
            flowRateM3Hr: Number(waterIrrigation.flowRateM3Hr) || 12.0,
            lastIrrigatedDate: waterIrrigation.lastIrrigatedDate || new Date().toISOString().split('T')[0]
        },
        cropYield: {
            cropName: cropYield.cropName || 'Cotton',
            variety: cropYield.variety || 'Bt Cotton MCU-5',
            sowingDate: cropYield.sowingDate || '2026-06-15',
            growthStage: cropYield.growthStage || 'FLOWERING_BOLL',
            historicalYieldQtlAcre: Number(cropYield.historicalYieldQtlAcre) || 10.0,
            expectedYieldQtlAcre: Number(cropYield.expectedYieldQtlAcre) || 12.0,
            fertilizerAppliedNotes: cropYield.fertilizerAppliedNotes || 'Standard NPK application',
            observedPestPressure: cropYield.observedPestPressure || 'LOW'
        },
        fieldNotes: fieldNotes || 'Manual test conducted via digital field kit.',
        createdAt: new Date().toISOString()
    };
    mockDb_js_1.db.landTestReports.unshift(newReport);
    // Compute satellite indices & comparison for this newly submitted report
    const defaultBands = {
        blue: 0.040,
        green: 0.080,
        red: 0.060,
        redEdge1: 0.135,
        redEdge2: 0.260,
        redEdge3: 0.340,
        nir: 0.440,
        redEdge4: 0.450,
        swir1: 0.170,
        swir2: 0.090,
        canopyTempC: 29.0,
        tempWetC: 24.0,
        tempDryC: 36.5,
        vci: 0.78,
        tci: 0.72
    };
    const indices = (0, shared_types_1.calculateAllRemoteSensingIndices)(defaultBands);
    const comparison = (0, shared_types_1.compareGroundVsSatellite)(newReport, indices);
    const advisory = (0, shared_types_1.generateAiAgronomicAdvisory)(newReport, indices, comparison);
    mockDb_js_1.db.groundVsSatelliteComparisons.unshift(comparison);
    mockDb_js_1.db.aiAgronomicAdvisories.unshift(advisory);
    mockDb_js_1.db.persist();
    return res.status(201).json({
        report: newReport,
        comparison,
        advisory
    });
});
// GET Ground vs Satellite comparison by plot ID or report ID
exports.remoteSensingRouter.get('/comparison/:plotId', auth_js_1.authenticate, (req, res) => {
    const { plotId } = req.params;
    const existing = mockDb_js_1.db.groundVsSatelliteComparisons.find(c => c.plotId === plotId);
    const advisory = mockDb_js_1.db.aiAgronomicAdvisories.find(a => a.plotId === plotId);
    const report = mockDb_js_1.db.landTestReports.find(r => r.plotId === plotId);
    if (existing && advisory) {
        return res.json({
            comparison: existing,
            advisory,
            landReport: report
        });
    }
    // If not yet evaluated, run on the fly
    const targetReport = report || mockDb_js_1.db.landTestReports[0];
    const defaultBands = {
        blue: 0.042,
        green: 0.078,
        red: 0.065,
        redEdge1: 0.125,
        redEdge2: 0.245,
        redEdge3: 0.320,
        nir: 0.410,
        redEdge4: 0.425,
        swir1: 0.185,
        swir2: 0.095,
        canopyTempC: 30.2,
        tempWetC: 24.5,
        tempDryC: 37.0,
        vci: 0.74,
        tci: 0.68
    };
    const indices = (0, shared_types_1.calculateAllRemoteSensingIndices)(defaultBands);
    const comparison = (0, shared_types_1.compareGroundVsSatellite)(targetReport, indices);
    const adv = (0, shared_types_1.generateAiAgronomicAdvisory)(targetReport, indices, comparison);
    return res.json({
        comparison,
        advisory: adv,
        landReport: targetReport
    });
});
// POST AI Agronomic Advisory Model
exports.remoteSensingRouter.post('/ai/agronomic-advisory', auth_js_1.authenticate, (req, res) => {
    const { landReportId, customBands } = req.body;
    const report = mockDb_js_1.db.landTestReports.find(r => r.id === landReportId) || mockDb_js_1.db.landTestReports[0];
    const bands = customBands || {
        blue: 0.040,
        green: 0.080,
        red: 0.060,
        redEdge1: 0.135,
        redEdge2: 0.260,
        redEdge3: 0.340,
        nir: 0.440,
        redEdge4: 0.450,
        swir1: 0.170,
        swir2: 0.090,
        canopyTempC: 29.0,
        tempWetC: 24.0,
        tempDryC: 36.5,
        vci: 0.78,
        tci: 0.72
    };
    const indices = (0, shared_types_1.calculateAllRemoteSensingIndices)(bands);
    const comparison = (0, shared_types_1.compareGroundVsSatellite)(report, indices);
    const advisory = (0, shared_types_1.generateAiAgronomicAdvisory)(report, indices, comparison);
    return res.json({
        aiModel: 'ENVI-AgriFusion-v2.4 (Ground-Sat Dual Neural Architecture)',
        inferenceTimestamp: new Date().toISOString(),
        advisory,
        comparison,
        indices
    });
});
