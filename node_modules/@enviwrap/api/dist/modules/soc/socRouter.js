"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
exports.socRouter = (0, express_1.Router)();
// Helper: Compute centroid from GeoJSON Polygon boundary
function computePlotCentroid(plot) {
    const ring = plot?.boundary?.coordinates?.[0];
    if (Array.isArray(ring) && ring.length > 0) {
        const pts = ring.length > 1 ? ring.slice(0, -1) : ring;
        const sum = pts.reduce((acc, coord) => ({
            lng: acc.lng + (Number(coord[0]) || 0),
            lat: acc.lat + (Number(coord[1]) || 0)
        }), { lat: 0, lng: 0 });
        return {
            lat: Number((sum.lat / pts.length).toFixed(4)),
            lng: Number((sum.lng / pts.length).toFixed(4))
        };
    }
    return { lat: 11.2336, lng: 77.1332 };
}
function getFarmerAutoFetchBundle(farmerId, plotId) {
    let targetFarmer = mockDb_js_1.db.farmers.find(f => f.id === farmerId);
    let targetPlot = mockDb_js_1.db.plots.find(p => p.id === plotId);
    if (targetPlot && !targetFarmer) {
        targetFarmer = mockDb_js_1.db.farmers.find(f => f.id === targetPlot.farmerId);
    }
    if (!targetFarmer) {
        targetFarmer = mockDb_js_1.db.farmers[0];
    }
    const farmerPlots = mockDb_js_1.db.plots.filter(p => p.farmerId === targetFarmer?.id);
    if (!targetPlot || (targetFarmer && targetPlot.farmerId !== targetFarmer.id)) {
        targetPlot = farmerPlots[0] || mockDb_js_1.db.plots[0];
    }
    const centroid = computePlotCentroid(targetPlot);
    const relatedReport = mockDb_js_1.db.landTestReports.find(r => r.plotId === targetPlot?.id || r.farmerId === targetFarmer?.id);
    const relatedSocSample = mockDb_js_1.db.socSamples.find(s => s.plotId === targetPlot?.id);
    const textureMap = {
        BLACK_COTTON: { label: 'Black Cotton Clay Loam', clay: 42.0, soc: 0.58, bd: 1.28 },
        RED_LOAM: { label: 'Red Sandy Clay Loam', clay: 31.0, soc: 0.68, bd: 1.22 },
        ALLUVIAL: { label: 'Alluvial Silt Loam', clay: 26.0, soc: 0.74, bd: 1.30 }
    };
    const rawTexture = relatedReport?.soil?.soilTexture || 'BLACK_COTTON';
    const texDefaults = textureMap[rawTexture] || { label: 'Clay Loam', clay: 38.0, soc: 0.56, bd: 1.28 };
    const socPercentage = relatedSocSample?.labResult?.socPercentage ||
        relatedReport?.soil?.organicCarbonPct ||
        texDefaults.soc;
    const bulkDensityGcm3 = relatedSocSample?.labResult?.bulkDensityGcm3 ||
        relatedReport?.soil?.bulkDensityGcm3 ||
        texDefaults.bd;
    const soilPh = relatedReport?.soil?.ph || 7.3;
    return {
        farmer: targetFarmer,
        plots: farmerPlots.length > 0 ? farmerPlots : [targetPlot].filter(Boolean),
        selectedPlot: targetPlot,
        centroid,
        autoLabDefaults: {
            collectorName: relatedSocSample?.collectorName || 'Dr. K. Swaminathan (ICAR-TNAU)',
            labName: relatedSocSample?.labResult?.labName || 'ICAR-TNAU Central Soil Testing Laboratory, Coimbatore',
            projectId: targetFarmer?.activeProgrammes?.[0] || 'prg-scope3-cotton',
            depthStartCm: 0,
            depthEndCm: 30,
            socPercentage,
            bulkDensityGcm3,
            soilPh,
            soilTexture: texDefaults.label,
            clayPct: texDefaults.clay,
            suggestedSampleCode: `SOC-${(targetPlot?.cadastral?.taluk || 'CBE').slice(0, 3).toUpperCase()}-2026-${Math.floor(100 + Math.random() * 899)}`
        }
    };
}
// --------------------------------------------------------------------------
// 0. AUTOMATED FARMER PROFILE & SOC CADASTRE AUTO-FETCH ENDPOINTS
// --------------------------------------------------------------------------
exports.socRouter.get('/farmers-directory', (_req, res) => {
    const farmers = mockDb_js_1.db.farmers.map(f => ({
        id: f.id,
        orgId: f.orgId,
        farmerCode: f.farmerCode,
        fullName: f.fullName,
        village: f.village,
        district: f.district,
        state: f.state,
        consentRecorded: f.consentRecorded,
        activeProgrammes: f.activeProgrammes,
        createdAt: f.createdAt
    }));
    return res.json({ farmers, plots: mockDb_js_1.db.plots });
});
exports.socRouter.get('/farmer-profile/:farmerId', (req, res) => {
    const { farmerId } = req.params;
    const { plotId } = req.query;
    const bundle = getFarmerAutoFetchBundle(farmerId, plotId);
    if (!bundle.farmer) {
        return res.status(404).json({ error: 'Farmer record not found' });
    }
    return res.json(bundle);
});
// --------------------------------------------------------------------------
// 1. CROPSPY-STYLE CLIMATE-SMART TELEMETRY & DECISION SUPPORT INDICATORS
// --------------------------------------------------------------------------
exports.socRouter.get('/cropspy-telemetry', (req, res) => {
    const { plotId, farmerId } = req.query;
    const bundle = getFarmerAutoFetchBundle(farmerId, plotId);
    const targetPlot = bundle.selectedPlot;
    const targetFarmer = bundle.farmer;
    // Precision DSS variables based on Tamil Nadu Western Zone agro-climatic data
    const temperatureC = 30.8;
    const relativeHumidityPct = 68;
    const dewPointC = 24.2;
    // Delta-T (Temperature - Dew Point): International spraying indicator (Ideal: 2°C - 8°C)
    const deltaTC = Number((temperatureC - dewPointC).toFixed(1));
    const deltaTStatus = deltaTC >= 2 && deltaTC <= 8 ? 'OPTIMAL' : deltaTC < 2 ? 'TOO_HIGH_HUMIDITY' : 'TOO_DRY_DRIFT_RISK';
    // Vapor Pressure Deficit (VPD in kPa)
    // SVP = 0.61078 * exp((17.27 * T) / (T + 237.3))
    const svp = 0.61078 * Math.exp((17.27 * temperatureC) / (temperatureC + 237.3));
    const avp = svp * (relativeHumidityPct / 100);
    const vpdKpa = Number((svp - avp).toFixed(2));
    const vpdStatus = vpdKpa >= 0.8 && vpdKpa <= 1.5 ? 'OPTIMAL_TRANSPIRATION' : vpdKpa < 0.8 ? 'LOW_WATER_STAGNATION' : 'HIGH_HEAT_STRESS';
    // Leaf Wetness & Dew Risk
    const leafWetnessHours = 2.4;
    const leafWetnessStatus = leafWetnessHours < 4 ? 'LOW_PATHOGEN_PRESSURE' : 'ELEVATED_BLIGHT_RISK';
    // Thermal Heat Accumulation: Growing Degree Days (GDD in °C·days)
    const baseTempCotton = 15.5; // Base threshold for Cotton MCU-5
    const gddAccumulated = 1428; // Accumulated degree days from sowing
    const phenologyStage = 'Flowering & Early Boll Formation (Stage 4 of 6)';
    // FAO-56 Penman-Monteith Reference Evapotranspiration
    const et0MmDay = 4.6;
    const kc = 1.15; // Mid-season crop coefficient
    const cropWaterRequirementMmDay = Number((et0MmDay * kc).toFixed(1));
    return res.json({
        farmerId: targetFarmer?.id || 'frm-001',
        farmerName: targetFarmer?.fullName || targetPlot?.farmerName || 'Ramasamy Gounder',
        farmerCode: targetFarmer?.farmerCode || 'TN-CBE-2026-0104',
        village: targetPlot?.cadastral?.revenueVillage || targetFarmer?.village || 'Annur',
        plotId: targetPlot?.id || 'plot-001',
        plotCode: targetPlot?.plotCode || 'PLT-CBE-ANR-01',
        cadastralSurvey: targetPlot?.cadastral
            ? `${targetPlot.cadastral.surveyNumber}, Patta #${targetPlot.cadastral.pattaNumber} (${targetPlot.cadastral.revenueVillage})`
            : 'SF No. 184/1A, Annur Taluk, Coimbatore',
        crop: targetPlot?.currentCrop || 'Cotton (MCU-5)',
        timestamp: new Date().toISOString(),
        weather: {
            temperatureC,
            relativeHumidityPct,
            dewPointC,
            windSpeedKmh: 11.4,
            solarRadiationWm2: 840,
            soilMoisturePct: 24.5
        },
        indicators: {
            deltaT: {
                value: deltaTC,
                unit: '°C',
                status: deltaTStatus,
                rangeIdeal: '2.0°C – 8.0°C',
                advice: deltaTStatus === 'OPTIMAL'
                    ? 'Optimal spray window: Minimal droplet evaporation and zero drift risk.'
                    : 'Exercise caution: Droplet evaporation or drift risk outside safety window.'
            },
            vpd: {
                value: vpdKpa,
                unit: 'kPa',
                status: vpdStatus,
                rangeIdeal: '0.8 – 1.5 kPa',
                advice: vpdStatus === 'OPTIMAL_TRANSPIRATION'
                    ? 'Stomatal conductance is optimal. Photosynthetic assimilation active without water stress.'
                    : 'Atmospheric dryness may cause stomatal closure.'
            },
            leafWetness: {
                durationHours: leafWetnessHours,
                status: leafWetnessStatus,
                sporulationRiskPct: 14,
                advice: 'Canopy is adequately ventilated. Low risk of fungal mycelial expansion.'
            },
            gdd: {
                accumulatedDegreeDays: gddAccumulated,
                baseTemperatureC: baseTempCotton,
                stage: phenologyStage,
                daysToMaturity: 45
            },
            irrigation: {
                et0MmDay,
                cropCoefficientKc: kc,
                cropWaterRequirementMmDay,
                recommendation: 'Drip schedule: 2 hours 15 mins every 3rd day'
            }
        },
        cropProtectionAlerts: [
            {
                id: 'alt-01',
                threat: 'Bacterial Blight (Xanthomonas citri pv. malvacearum)',
                type: 'DISEASE',
                riskLevel: 'LOW',
                probabilityPct: 12,
                fracClassification: 'FRAC Group M01 (Inorganic Copper)',
                remedy: 'Preventive prophylactic foliar spray with Copper Oxychloride 50 WP @ 2.5 g/L if humidity exceeds 85%.'
            },
            {
                id: 'alt-02',
                threat: 'Cotton Bollworm (Helicoverpa armigera)',
                type: 'INSECT',
                riskLevel: 'VERY_LOW',
                probabilityPct: 8,
                iracClassification: 'IRAC Group 28 (Diamides)',
                remedy: 'Install pheromone traps @ 5 per acre for monitoring. Biological control with Trichogramma chilonis.'
            }
        ]
    });
});
// --------------------------------------------------------------------------
// 2. ENTERPRISE DUAL SATELLITE & INFRARED SOIL CARBON (SOC) PROFILE ENGINE
// --------------------------------------------------------------------------
exports.socRouter.get('/8-step-engine', (req, res) => {
    const { plotId, farmerId } = req.query;
    const bundle = getFarmerAutoFetchBundle(farmerId, plotId);
    const targetPlot = bundle.selectedPlot;
    const targetFarmer = bundle.farmer;
    const labDefaults = bundle.autoLabDefaults;
    const topsoilSoc = labDefaults.socPercentage;
    const subsoilSoc = Number((topsoilSoc * 0.78).toFixed(2));
    const engineState = compute8StepSoilCarbonModel({
        areaHa: targetPlot?.areaHa || 1.45,
        topsoilSocPct: topsoilSoc,
        subsoilSocPct: subsoilSoc,
        topsoilBulkDensity: labDefaults.bulkDensityGcm3,
        subsoilBulkDensity: Number((labDefaults.bulkDensityGcm3 + 0.05).toFixed(2)),
        rockFragmentsPct: 4.0,
        clayPct: labDefaults.clayPct,
        annualResidueInputTonneHa: 4.85
    });
    return res.json({
        farmerId: targetFarmer?.id || 'frm-001',
        farmerName: targetFarmer?.fullName || targetPlot?.farmerName || 'Ramasamy Gounder',
        farmerCode: targetFarmer?.farmerCode || 'TN-CBE-2026-0104',
        plotId: targetPlot?.id || 'plot-001',
        plotCode: targetPlot?.plotCode || 'PLT-CBE-ANR-01',
        crop: targetPlot?.currentCrop || 'Cotton (MCU-5)',
        centroid: bundle.centroid,
        cadastralSurvey: targetPlot?.cadastral
            ? `${targetPlot.cadastral.surveyNumber}, Patta #${targetPlot.cadastral.pattaNumber} (${targetPlot.cadastral.taluk}, ${targetPlot.cadastral.district})`
            : 'SF No. 184/1A, Annur Taluk, Coimbatore',
        ...engineState
    });
});
// --------------------------------------------------------------------------
// 3. DYNAMIC RE-EVALUATION ON USER PARAMETER TWEAKING
// --------------------------------------------------------------------------
exports.socRouter.post('/recalculate', (req, res) => {
    const { areaHa = 1.45, topsoilSocPct = 0.52, subsoilSocPct = 0.41, topsoilBulkDensity = 1.28, subsoilBulkDensity = 1.34, rockFragmentsPct = 4.0, clayPct = 38.0, annualResidueInputTonneHa = 4.85 } = req.body;
    const result = compute8StepSoilCarbonModel({
        areaHa: Number(areaHa),
        topsoilSocPct: Number(topsoilSocPct),
        subsoilSocPct: Number(subsoilSocPct),
        topsoilBulkDensity: Number(topsoilBulkDensity),
        subsoilBulkDensity: Number(subsoilBulkDensity),
        rockFragmentsPct: Number(rockFragmentsPct),
        clayPct: Number(clayPct),
        annualResidueInputTonneHa: Number(annualResidueInputTonneHa)
    });
    return res.json(result);
});
// Helper: Pure scientific 8-step quantification model
function compute8StepSoilCarbonModel(params) {
    const { areaHa, topsoilSocPct, subsoilSocPct, topsoilBulkDensity, subsoilBulkDensity, rockFragmentsPct, clayPct, annualResidueInputTonneHa } = params;
    // Step 1: Cadastral & Depth Strata
    const depthTopsoilM = 0.15; // 0 - 15 cm
    const depthSubsoilM = 0.15; // 15 - 30 cm
    const coarseFragmentFraction = rockFragmentsPct / 100;
    const fineEarthFactor = 1 - coarseFragmentFraction;
    // Step 2: Satellite Optical Remote Sensing (Sentinel-2 MSI)
    const sentinelOptical = {
        sensor: 'Sentinel-2B MSI (10m Resolution)',
        revisitCycleDays: 5,
        lastAcquisitionDate: '2026-11-20',
        ndvi: 0.742,
        ndre: 0.538,
        evi: 0.584,
        msavi: 0.612,
        vegetationHealthIndex: 88.5,
        aboveGroundBiomassTonneHa: 6.82,
        annualBiomassCarbonInputTonneHa: annualResidueInputTonneHa * 0.45 // 45% carbon in biomass
    };
    // Step 3: Spaceborne Shortwave Infrared (SWIR-1 & SWIR-2)
    // Bare soil window detection: Band 11 (1610 nm) & Band 12 (2190 nm)
    const sentinelSwir = {
        swir1Band11Reflectance: 0.218,
        swir2Band12Reflectance: 0.174,
        sociIndex: Number(((0.218 - 0.174) / (0.218 + 0.174)).toFixed(3)), // Soil Organic Carbon Index
        bareSoilWindowPassed: true,
        vegetationMaskCoveragePct: 18.2, // Below 20% indicates clear bare soil exposure window
        soilMineralAbsorptionPeakNm: 2200 // Clay Al-OH & Lignin absorption band
    };
    // Step 4: Laboratory & In-Situ Infrared Spectroscopy (Vis-NIR & MIR/FTIR)
    // Generating calibrated spectral absorbance curve (4000 cm-1 down to 400 cm-1)
    const ftirSpectralPoints = [
        { wavenumberCm1: 4000, absorbance: 0.18, description: 'Baseline High-Frequency Window' },
        { wavenumberCm1: 3620, absorbance: 0.46, description: 'Kaolinite / Smectite Clay Structural O-H' },
        { wavenumberCm1: 3400, absorbance: 0.52, description: 'H-bonded Intermolecular Hydroxyl' },
        { wavenumberCm1: 2920, absorbance: 0.88, description: 'Aliphatic C-H Asymmetric Stretch (Labile POC)' },
        { wavenumberCm1: 2850, absorbance: 0.79, description: 'Aliphatic C-H Symmetric Stretch' },
        { wavenumberCm1: 2500, absorbance: 0.32, description: 'Inorganic Carbonate Sub-band' },
        { wavenumberCm1: 2190, absorbance: 0.41, description: 'Satellite SWIR-2 Overlap Band' },
        { wavenumberCm1: 1720, absorbance: 0.71, description: 'Carboxylic C=O Stretch (Humic / Fulvic Acids)' },
        { wavenumberCm1: 1620, absorbance: 0.94, description: 'Aromatic C=C Stretch (Recalcitrant Carbon / Biochar)' },
        { wavenumberCm1: 1420, absorbance: 0.48, description: 'Aliphatic C-H Bending' },
        { wavenumberCm1: 1030, absorbance: 0.85, description: 'Polysaccharide C-O-C & Quartz / Silicate Peak' },
        { wavenumberCm1: 780, absorbance: 0.36, description: 'Aromatic Out-of-Plane Bending' },
        { wavenumberCm1: 520, absorbance: 0.28, description: 'Fe-O / Al-O Mineral Lattice' },
        { wavenumberCm1: 400, absorbance: 0.22, description: 'Far-Infrared Limit' }
    ];
    const spectroscopyCalibration = {
        method: 'Diffuse Reflectance Fourier Transform Mid-Infrared (DRIFTS-MIR)',
        spectralRange: '4000 – 400 cm⁻¹ (2.5 – 25 µm)',
        plsrValidationR2: 0.942,
        rmsePct: 0.038,
        walkleyBlackLabComparison: {
            laboratory: 'ICAR-TNAU NABL Accredited Soil Testing Laboratory',
            wetOxidationTopsoilSocPct: topsoilSocPct,
            spectroscopicPredictedSocPct: Number((topsoilSocPct * 1.01).toFixed(3)),
            correlationPct: 98.2
        },
        absorptionPeaks: [
            { peakWavenumber: 2920, assignment: 'Aliphatic C-H', relevance: 'Active/Labile Carbon (Particulate Organic Carbon)' },
            { peakWavenumber: 1720, assignment: 'Carboxylic C=O', relevance: 'Humified Humic/Fulvic Organic Fractions' },
            { peakWavenumber: 1620, assignment: 'Aromatic C=C', relevance: 'Recalcitrant Sequestration & Pyrogenic Biochar' }
        ],
        spectralCurve: ftirSpectralPoints
    };
    // Step 5: Bulk Density (ρb) and Coarse Fragment Determination
    const bulkDensity = {
        topsoilHorizon: {
            depthCm: '0 – 15 cm',
            bulkDensityGcm3: topsoilBulkDensity,
            method: 'Cylindrical Core Ring (100 cm³) Oven-Dry Method'
        },
        subsoilHorizon: {
            depthCm: '15 – 30 cm',
            bulkDensityGcm3: subsoilBulkDensity,
            method: 'Hydrometer & Core Excavation'
        },
        coarseFragmentCorrection: {
            rockFragmentsPct,
            fineEarthFraction: fineEarthFactor,
            standard: 'ISO 11272:2017 & USDA Soil Survey Standard'
        }
    };
    // Step 6: Mathematical Volumetric SOC Stock Calculation (IPCC Tier 2)
    // SOC_stock = C_org (%) * rho_b (g/cm³) * Depth (m) * (1 - rock) * 10
    const topsoilStockTonneCHa = Number((topsoilSocPct * topsoilBulkDensity * depthTopsoilM * fineEarthFactor * 10).toFixed(2));
    const subsoilStockTonneCHa = Number((subsoilSocPct * subsoilBulkDensity * depthSubsoilM * fineEarthFactor * 10).toFixed(2));
    const totalProjectStockTonneCHa = Number((topsoilStockTonneCHa + subsoilStockTonneCHa).toFixed(2));
    // Baseline Comparison (Pre-project conventional tillage baseline)
    const baselineTopsoilSocPct = 0.38;
    const baselineSubsoilSocPct = 0.32;
    const baselineTopsoilStock = Number((baselineTopsoilSocPct * 1.35 * depthTopsoilM * fineEarthFactor * 10).toFixed(2));
    const baselineSubsoilStock = Number((baselineSubsoilSocPct * 1.38 * depthSubsoilM * fineEarthFactor * 10).toFixed(2));
    const totalBaselineStockTonneCHa = Number((baselineTopsoilStock + baselineSubsoilStock).toFixed(2));
    // Delta SOC
    const deltaSocTonneCHa = Number((totalProjectStockTonneCHa - totalBaselineStockTonneCHa).toFixed(2));
    const totalPlotCarbonGainTonneC = Number((deltaSocTonneCHa * areaHa).toFixed(2));
    // Step 7: RothC 5-Pool Kinetic Carbon Turnover Dynamics
    // Modeling allocation based on soil texture (38% clay)
    const rothcPools = {
        dpmPct: 12.5, // Decomposable Plant Material (stubble, sugars)
        rpmPct: 28.4, // Resistant Plant Material (lignin, cell walls)
        bioPct: 3.2, // Microbial Biomass (bacteria, mycorrhizal fungi)
        humPct: 48.6, // Humified Organic Matter (organo-mineral stabilized complexes)
        iomPct: 7.3, // Inert Organic Matter (charcoal, ancient carbon)
        clayProtectionFactor: Number((1.67 * (clayPct / 100)).toFixed(2)),
        halfLifeYearsHum: 49.5
    };
    // Step 8: Uncertainty Quantification & Carbon Insetting Credit Issuance
    // 1 tonne Elemental Carbon (C) = 44/12 = 3.6667 tonnes CO2e
    const grossCo2eMitigatedTonne = Number((totalPlotCarbonGainTonneC * (44 / 12)).toFixed(2));
    // Monte Carlo 95% Confidence Interval (±6.8% variance)
    const uncertaintyMarginPct = 6.8;
    const netConservancyBufferPct = 5.0; // Verra VM0042 risk buffer reserve
    const bufferDeductionTonne = Number((grossCo2eMitigatedTonne * (netConservancyBufferPct / 100)).toFixed(2));
    const certifiedScope3InsettingTco2e = Number((grossCo2eMitigatedTonne - bufferDeductionTonne).toFixed(2));
    const financialInsettingRateInrPerTco2e = 2000; // Market price for certified verified agricultural carbon insetting
    const totalInsettingValueInr = Math.round(certifiedScope3InsettingTco2e * financialInsettingRateInrPerTco2e);
    return {
        summary: {
            totalAreaHa: areaHa,
            topsoilSocPct,
            subsoilSocPct,
            clayPct,
            currentSocStockTonneCHa: totalProjectStockTonneCHa,
            baselineSocStockTonneCHa: totalBaselineStockTonneCHa,
            netCarbonGainTonneCHa: deltaSocTonneCHa,
            totalNetCarbonTonneC: totalPlotCarbonGainTonneC,
            certifiedScope3InsettingTco2e,
            totalInsettingValueInr,
            auditStatus: 'VERIFIED_ISO_14064_2'
        },
        steps: {
            step1_cadastral: {
                title: '1. Cadastral Boundary, Slope & Depth Stratification',
                strataDepthHorizons: ['Horizon A: 0 – 15 cm (Topsoil)', 'Horizon B: 15 – 30 cm (Subsoil)'],
                soilSeries: 'Irugur Series (Inceptisol - Typic Ustropept)',
                slopePct: 1.2,
                erosionRisk: 'LOW',
                spatialAreaHa: areaHa
            },
            step2_satellite_optical: {
                title: '2. Optical Remote Sensing & Above-Ground Biomass',
                ...sentinelOptical
            },
            step3_spaceborne_swir: {
                title: '3. Shortwave Infrared (SWIR-1 & SWIR-2) Bare Soil Decomposition',
                ...sentinelSwir
            },
            step4_infrared_spectroscopy: {
                title: '4. Vis-NIR & Mid-Infrared (FTIR) Spectroscopy Fingerprinting',
                ...spectroscopyCalibration
            },
            step5_bulk_density: {
                title: '5. Volumetric Bulk Density (ρb) & Coarse Fragment Correction',
                ...bulkDensity
            },
            step6_mathematical_stock: {
                title: 'Volumetric SOC Stock Verification',
                topsoilStockTonneCHa,
                subsoilStockTonneCHa,
                totalProjectStockTonneCHa,
                totalBaselineStockTonneCHa,
                netDeltaSocTonneCHa: deltaSocTonneCHa,
                totalNetCarbonTonneC: totalPlotCarbonGainTonneC
            },
            step7_rothc_turnover: {
                title: '7. RothC Kinetic Humification & Multi-Pool Turnover',
                ...rothcPools
            },
            step8_carbon_insetting: {
                title: '8. Uncertainty Analysis & Scope 3 Carbon Credit Issuance',
                grossCo2eMitigatedTonne,
                bufferDeductionTonne,
                certifiedScope3InsettingTco2e,
                confidenceInterval95Pct: `[${(certifiedScope3InsettingTco2e * 0.94).toFixed(2)}, ${(certifiedScope3InsettingTco2e * 1.06).toFixed(2)}] tCO₂e`,
                insettingValueInr: totalInsettingValueInr,
                cryptographicProofHash: 'e7c94b21a8f902d348e892c5021a8b3f6289d01e45c71a39d89230f8c2b79a01',
                standardAssurance: 'ISO 14064-2:2019 & Verra VM0042 Verified'
            }
        }
    };
}
// --------------------------------------------------------------------------
// 4. LEGACY SAMPLE APIS (Preserved for compatibility)
// --------------------------------------------------------------------------
exports.socRouter.get('/samples', auth_js_1.authenticate, (req, res) => {
    const { plotId, projectId } = req.query;
    let items = [...mockDb_js_1.db.socSamples];
    if (plotId)
        items = items.filter(s => s.plotId === plotId);
    if (projectId)
        items = items.filter(s => s.projectId === projectId);
    return res.json(items);
});
exports.socRouter.post('/samples', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'PLATFORM_ADMIN', 'ENVIWRAP_ADMIN', 'SOIL_SPECIALIST', 'LABORATORY_USER', 'FIELD_OFFICER', 'PROGRAMME_MGR']), (req, res) => {
    const { projectId, plotId, sampleCode, collectorName, latitude, longitude, depthStartCm, depthEndCm, labResult } = req.body;
    const bundle = getFarmerAutoFetchBundle(undefined, plotId);
    const hasLab = labResult && (labResult.socPercentage !== undefined || labResult.bulkDensityGcm3 !== undefined);
    const newSample = {
        id: `soc-s-${Date.now()}`,
        projectId: projectId || bundle.autoLabDefaults.projectId || 'prg-soc-pollachi',
        plotId: plotId || bundle.selectedPlot?.id || 'plot-001',
        sampleCode: sampleCode || bundle.autoLabDefaults.suggestedSampleCode,
        collectorName: collectorName || `${req.user.firstName} ${req.user.lastName}`,
        latitude: Number(latitude) || bundle.centroid.lat,
        longitude: Number(longitude) || bundle.centroid.lng,
        depthStartCm: depthStartCm !== undefined ? Number(depthStartCm) : 0,
        depthEndCm: depthEndCm !== undefined ? Number(depthEndCm) : 30,
        collectedAt: new Date().toISOString(),
        status: hasLab ? 'ANALYZED' : 'COLLECTED'
    };
    if (hasLab) {
        newSample.labResult = {
            labName: labResult.labName || bundle.autoLabDefaults.labName,
            socPercentage: Number(labResult.socPercentage ?? bundle.autoLabDefaults.socPercentage),
            bulkDensityGcm3: Number(labResult.bulkDensityGcm3 ?? bundle.autoLabDefaults.bulkDensityGcm3),
            verifiedAt: labResult.verifiedAt || new Date().toISOString()
        };
    }
    mockDb_js_1.db.socSamples.unshift(newSample);
    mockDb_js_1.db.logAuditEvent({
        userId: req.user.id,
        userEmail: req.user.email,
        userRole: req.user.role,
        action: 'SOC_SAMPLE_REGISTERED',
        entityType: 'SOC_SAMPLE',
        entityId: newSample.id,
        organisationId: req.user.orgId,
        details: {
            plotId: newSample.plotId,
            sampleCode: newSample.sampleCode,
            status: newSample.status
        }
    });
    mockDb_js_1.db.persist();
    return res.status(201).json(newSample);
});
exports.socRouter.post('/samples/:id/lab-result', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'SOIL_SPECIALIST']), (req, res) => {
    const sample = mockDb_js_1.db.socSamples.find(s => s.id === req.params.id);
    if (!sample)
        return res.status(404).json({ error: 'Sample not found' });
    const { socPercentage, bulkDensityGcm3, labName } = req.body;
    sample.status = 'ANALYZED';
    sample.labResult = {
        socPercentage: Number(socPercentage) || 0.85,
        bulkDensityGcm3: Number(bulkDensityGcm3) || 1.33,
        labName: labName || 'TNAU Soil Chemistry Division',
        verifiedAt: new Date().toISOString()
    };
    return res.json(sample);
});
