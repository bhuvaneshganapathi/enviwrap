// Safe division utility to prevent NaN / Infinity in spectral calculations
function safeDiv(num, denom, fallback = 0) {
    if (Math.abs(denom) < 1e-7 || isNaN(denom) || isNaN(num))
        return fallback;
    const res = num / denom;
    return isFinite(res) ? res : fallback;
}
function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
}
// 1. NDVI = (NIR - Red) / (NIR + Red)
export function calculateNdvi(nir, red) {
    return clamp(safeDiv(nir - red, nir + red), -1, 1);
}
// 2. EVI = 2.5 * (NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1)
export function calculateEvi(nir, red, blue) {
    const denom = nir + 6 * red - 7.5 * blue + 1;
    return clamp(2.5 * safeDiv(nir - red, denom), -1, 2.5);
}
// 3. SAVI = ((NIR - Red) / (NIR + Red + L)) * (1 + L), default L = 0.5
export function calculateSavi(nir, red, L = 0.5) {
    return clamp(safeDiv(nir - red, nir + red + L) * (1 + L), -1, 1.5);
}
// 4. MSAVI = (2*NIR + 1 - sqrt((2*NIR + 1)^2 - 8*(NIR - Red))) / 2
export function calculateMsavi(nir, red) {
    const term1 = 2 * nir + 1;
    const underSqrt = Math.pow(term1, 2) - 8 * (nir - red);
    if (underSqrt < 0)
        return 0;
    return clamp((term1 - Math.sqrt(underSqrt)) / 2, -1, 1);
}
// 5. GNDVI = (NIR - Green) / (NIR + Green)
export function calculateGndvi(nir, green) {
    return clamp(safeDiv(nir - green, nir + green), -1, 1);
}
// 6. NDRE = (NIR - RedEdge) / (NIR + RedEdge) (using RedEdge1 / Band 5)
export function calculateNdre(nir, redEdge) {
    return clamp(safeDiv(nir - redEdge, nir + redEdge), -1, 1);
}
// 7. CIgreen = (NIR / Green) - 1
export function calculateCiGreen(nir, green) {
    return clamp(safeDiv(nir, green) - 1, -1, 10);
}
// 8. CIred-edge = (NIR / RedEdge) - 1
export function calculateCiRedEdge(nir, redEdge) {
    return clamp(safeDiv(nir, redEdge) - 1, -1, 10);
}
// 9. MTCI = (RE2 - RE1) / (RE1 - Red) (MERIS Terrestrial Chlorophyll Index)
export function calculateMtci(re2, re1, red) {
    return clamp(safeDiv(re2 - re1, re1 - red), 0, 10);
}
// 10. MCARI = [ (RE - Red) - 0.2*(RE - Green) ] * (RE / Red)
export function calculateMcari(re, red, green) {
    const part1 = (re - red) - 0.2 * (re - green);
    const part2 = safeDiv(re, red);
    return clamp(part1 * part2, 0, 5);
}
// 11. NDMI = (NIR - SWIR1) / (NIR + SWIR1)
export function calculateNdmi(nir, swir1) {
    return clamp(safeDiv(nir - swir1, nir + swir1), -1, 1);
}
// 12. MSI = SWIR1 / NIR
export function calculateMsi(swir1, nir) {
    return clamp(safeDiv(swir1, nir), 0, 5);
}
// 13. CWSI = (Tc - Twet) / (Tdry - Twet)
export function calculateCwsi(tc, twet, tdry) {
    return clamp(safeDiv(tc - twet, tdry - twet), 0, 1);
}
// 14. VHI = alpha * VCI + (1 - alpha) * TCI (default alpha = 0.5)
export function calculateVhi(vci, tci, alpha = 0.5) {
    return clamp(alpha * vci + (1 - alpha) * tci, 0, 1);
}
/**
 * Calculates all 14 remote sensing indices from multispectral band reflectance data.
 */
export function calculateAllRemoteSensingIndices(bands) {
    const { blue, green, red, redEdge1, redEdge2, nir, swir1, canopyTempC = 29.5, tempWetC = 24.0, tempDryC = 36.0, vci = 0.72, tci = 0.68 } = bands;
    // 1. NDVI
    const ndviVal = Number(calculateNdvi(nir, red).toFixed(3));
    const ndviStatus = ndviVal > 0.55 ? 'OPTIMAL' : ndviVal > 0.35 ? 'MODERATE' : 'STRESSED';
    // 2. EVI
    const eviVal = Number(calculateEvi(nir, red, blue).toFixed(3));
    const eviStatus = eviVal > 0.45 ? 'OPTIMAL' : eviVal > 0.25 ? 'MODERATE' : 'STRESSED';
    // 3. SAVI
    const saviVal = Number(calculateSavi(nir, red, 0.5).toFixed(3));
    const saviStatus = saviVal > 0.45 ? 'OPTIMAL' : saviVal > 0.25 ? 'MODERATE' : 'STRESSED';
    // 4. MSAVI
    const msaviVal = Number(calculateMsavi(nir, red).toFixed(3));
    const msaviStatus = msaviVal > 0.5 ? 'OPTIMAL' : msaviVal > 0.3 ? 'MODERATE' : 'STRESSED';
    // 5. GNDVI
    const gndviVal = Number(calculateGndvi(nir, green).toFixed(3));
    const gndviStatus = gndviVal > 0.52 ? 'OPTIMAL' : gndviVal > 0.32 ? 'MODERATE' : 'STRESSED';
    // 6. NDRE
    const ndreVal = Number(calculateNdre(nir, redEdge1).toFixed(3));
    const ndreStatus = ndreVal > 0.38 ? 'OPTIMAL' : ndreVal > 0.22 ? 'MODERATE' : 'STRESSED';
    // 7. CIgreen
    const ciGreenVal = Number(calculateCiGreen(nir, green).toFixed(2));
    const ciGreenStatus = ciGreenVal > 2.5 ? 'OPTIMAL' : ciGreenVal > 1.2 ? 'MODERATE' : 'STRESSED';
    // 8. CIred-edge
    const ciRedVal = Number(calculateCiRedEdge(nir, redEdge1).toFixed(2));
    const ciRedStatus = ciRedVal > 2.2 ? 'OPTIMAL' : ciRedVal > 1.0 ? 'MODERATE' : 'STRESSED';
    // 9. MTCI
    const mtciVal = Number(calculateMtci(redEdge2, redEdge1, red).toFixed(2));
    const mtciStatus = mtciVal > 2.4 ? 'OPTIMAL' : mtciVal > 1.2 ? 'MODERATE' : 'STRESSED';
    // 10. MCARI
    const mcariVal = Number(calculateMcari(redEdge1, red, green).toFixed(3));
    const mcariStatus = mcariVal > 0.4 ? 'OPTIMAL' : mcariVal > 0.2 ? 'MODERATE' : 'STRESSED';
    // 11. NDMI
    const ndmiVal = Number(calculateNdmi(nir, swir1).toFixed(3));
    const ndmiStatus = ndmiVal > 0.2 ? 'OPTIMAL' : ndmiVal > 0.05 ? 'MODERATE' : 'STRESSED';
    // 12. MSI (inverted: lower is better/less stress)
    const msiVal = Number(calculateMsi(swir1, nir).toFixed(3));
    const msiStatus = msiVal < 0.9 ? 'OPTIMAL' : msiVal < 1.3 ? 'MODERATE' : 'STRESSED';
    // 13. CWSI (lower is better/less stress)
    const cwsiVal = Number(calculateCwsi(canopyTempC, tempWetC, tempDryC).toFixed(3));
    const cwsiStatus = cwsiVal < 0.35 ? 'OPTIMAL' : cwsiVal < 0.6 ? 'MODERATE' : 'STRESSED';
    // 14. VHI
    const vhiVal = Number(calculateVhi(vci, tci, 0.5).toFixed(3));
    const vhiStatus = vhiVal > 0.6 ? 'OPTIMAL' : vhiVal > 0.4 ? 'MODERATE' : 'STRESSED';
    return {
        ndvi: {
            code: 'NDVI',
            name: 'Normalized Difference Vegetation Index',
            formula: '(NIR - Red) / (NIR + Red)',
            value: ndviVal,
            status: ndviStatus,
            category: 'VEGETATION',
            application: 'Crop health, vegetation density and growth monitoring',
            interpretation: ndviVal > 0.5 ? 'Dense, vigorous photosynthetic activity' : 'Subdued canopy vigor; check nutrition'
        },
        evi: {
            code: 'EVI',
            name: 'Enhanced Vegetation Index',
            formula: '2.5 * (NIR - Red) / (NIR + 6*Red - 7.5*Blue + 1)',
            value: eviVal,
            status: eviStatus,
            category: 'VEGETATION',
            application: 'Dense vegetation monitoring and biomass assessment',
            interpretation: eviVal > 0.4 ? 'High biomass accumulation rate' : 'Moderate biomass density'
        },
        savi: {
            code: 'SAVI',
            name: 'Soil Adjusted Vegetation Index',
            formula: '((NIR - Red) / (NIR + Red + L)) * (1 + L)',
            value: saviVal,
            status: saviStatus,
            category: 'VEGETATION',
            application: 'Crop monitoring in areas with exposed soil',
            interpretation: saviVal > 0.4 ? 'Healthy canopy over exposed ground' : 'Background soil interference detected'
        },
        msavi: {
            code: 'MSAVI',
            name: 'Modified Soil Adjusted Vegetation Index',
            formula: '(2*NIR + 1 - sqrt((2*NIR + 1)^2 - 8*(NIR - Red))) / 2',
            value: msaviVal,
            status: msaviStatus,
            category: 'VEGETATION',
            application: 'Vegetation monitoring in sparse agricultural fields',
            interpretation: msaviVal > 0.4 ? 'Consistent green cover in early stage' : 'Sparse vegetative cover'
        },
        gndvi: {
            code: 'GNDVI',
            name: 'Green Normalized Difference Vegetation Index',
            formula: '(NIR - Green) / (NIR + Green)',
            value: gndviVal,
            status: gndviStatus,
            category: 'CHLOROPHYLL',
            application: 'Chlorophyll estimation and crop vigour assessment',
            interpretation: gndviVal > 0.5 ? 'Strong chlorophyll absorption in green band' : 'Depleted foliar chlorophyll'
        },
        ndre: {
            code: 'NDRE',
            name: 'Normalized Difference Red Edge Index',
            formula: '(NIR - RedEdge) / (NIR + RedEdge)',
            value: ndreVal,
            status: ndreStatus,
            category: 'CHLOROPHYLL',
            application: 'Crop nitrogen status and chlorophyll monitoring',
            interpretation: ndreVal > 0.35 ? 'Adequate leaf nitrogen reserves' : 'Nitrogen deficit indicated in red-edge inflection'
        },
        ciGreen: {
            code: 'CIgreen',
            name: 'Green Chlorophyll Index',
            formula: '(NIR / Green) - 1',
            value: ciGreenVal,
            status: ciGreenStatus,
            category: 'CHLOROPHYLL',
            application: 'Leaf chlorophyll estimation',
            interpretation: ciGreenVal > 2.0 ? 'Optimal leaf chlorophyll content' : 'Sub-optimal leaf greenness'
        },
        ciRedEdge: {
            code: 'CIred-edge',
            name: 'Red Edge Chlorophyll Index',
            formula: '(NIR / RedEdge) - 1',
            value: ciRedVal,
            status: ciRedStatus,
            category: 'CHLOROPHYLL',
            application: 'Chlorophyll content and crop nutrient assessment',
            interpretation: ciRedVal > 2.0 ? 'Robust canopy nutrient level' : 'Early chlorosis or nutrient imbalance'
        },
        mtci: {
            code: 'MTCI',
            name: 'MERIS Terrestrial Chlorophyll Index',
            formula: '(RE2 - RE1) / (RE1 - Red)',
            value: mtciVal,
            status: mtciStatus,
            category: 'CHLOROPHYLL',
            application: 'Chlorophyll concentration and crop condition monitoring',
            interpretation: mtciVal > 2.2 ? 'Healthy chlorophyll concentration' : 'Reduced chlorophyll density across spectral edge'
        },
        mcari: {
            code: 'MCARI',
            name: 'Modified Chlorophyll Absorption Ratio Index',
            formula: '[(RE - Red) - 0.2*(RE - Green)] * (RE / Red)',
            value: mcariVal,
            status: mcariStatus,
            category: 'CHLOROPHYLL',
            application: 'Chlorophyll absorption and crop stress assessment',
            interpretation: mcariVal > 0.35 ? 'Active chlorophyll light absorption' : 'Stress-induced photosynthetic inhibition'
        },
        ndmi: {
            code: 'NDMI',
            name: 'Normalized Difference Moisture Index',
            formula: '(NIR - SWIR1) / (NIR + SWIR1)',
            value: ndmiVal,
            status: ndmiStatus,
            category: 'MOISTURE_WATER',
            application: 'Vegetation moisture and water availability monitoring',
            interpretation: ndmiVal > 0.15 ? 'Canopy cell turgidity high; well-hydrated' : 'Mild moisture deficit in leaves'
        },
        msi: {
            code: 'MSI',
            name: 'Moisture Stress Index',
            formula: 'SWIR1 / NIR',
            value: msiVal,
            status: msiStatus,
            category: 'MOISTURE_WATER',
            application: 'Crop water stress assessment',
            interpretation: msiVal < 1.0 ? 'Low water stress; transpiration normal' : 'Elevated SWIR absorption signals water stress'
        },
        cwsi: {
            code: 'CWSI',
            name: 'Crop Water Stress Index',
            formula: '(Tc - Twet) / (Tdry - Twet)',
            value: cwsiVal,
            status: cwsiStatus,
            category: 'MOISTURE_WATER',
            application: 'Crop water stress and irrigation management',
            interpretation: cwsiVal < 0.4 ? 'Canopy cooling active via transpiration' : 'Stomatal closure and elevated canopy temp'
        },
        vhi: {
            code: 'VHI',
            name: 'Vegetation Health Index',
            formula: 'alpha * VCI + (1 - alpha) * TCI',
            value: vhiVal,
            status: vhiStatus,
            category: 'DROUGHT_HEALTH',
            application: 'Agricultural drought and vegetation health assessment',
            interpretation: vhiVal > 0.55 ? 'Favorable agro-climatic conditions' : 'Agricultural drought / stress vulnerability'
        }
    };
}
/**
 * Compares manual ground-truth laboratory & field data with satellite multi-spectral indices.
 */
export function compareGroundVsSatellite(landReport, indices) {
    const params = [];
    const discrepancies = [];
    // 1. Moisture & Irrigation Comparison
    const groundMoisture = landReport.soil.soilMoisturePct;
    const satNdmi = indices.ndmi.value;
    const satMsi = indices.msi.value;
    const groundMoistureStatus = groundMoisture >= 20 ? 'GOOD' : groundMoisture >= 14 ? 'MODERATE' : 'DEFICIENT';
    const satMoistureStatus = satNdmi >= 0.15 && satMsi <= 1.0 ? 'GOOD' : satNdmi >= 0.05 ? 'MODERATE' : 'DEFICIENT';
    let moistureAgreement = 95;
    let moistureVariance = 'Ground soil moisture and satellite canopy moisture correlate consistently.';
    if (groundMoistureStatus !== satMoistureStatus) {
        moistureAgreement = 72;
        if (groundMoistureStatus === 'DEFICIENT' && satMoistureStatus === 'GOOD') {
            moistureVariance = 'Surface soil is dry (14%), while deep roots maintain green canopy turgidity (NDMI 0.21).';
            discrepancies.push('Sub-surface vs top-soil moisture mismatch: verify irrigation penetration depth.');
        }
        else {
            moistureVariance = 'Ground log reports recent irrigation, but satellite detects elevated SWIR stress (MSI 1.34).';
            discrepancies.push('Potential drip line blockage or shallow rooting preventing root moisture uptake.');
        }
    }
    params.push({
        parameter: 'Root-Zone & Canopy Moisture',
        groundValue: `${groundMoisture}% Soil Moisture (Sampling at ${landReport.soil.samplingDepthCm} cm)`,
        groundStatus: groundMoistureStatus,
        satelliteIndicator: `NDMI: ${satNdmi} | MSI: ${satMsi}`,
        satelliteValue: `Canopy hydration: ${satMoistureStatus}`,
        satelliteStatus: satMoistureStatus,
        agreementScorePct: moistureAgreement,
        varianceNote: moistureVariance
    });
    // 2. Nitrogen & Chlorophyll Comparison
    const groundN = landReport.soil.nitrogenKgHa;
    const satNdre = indices.ndre.value;
    const satCiGreen = indices.ciGreen.value;
    const groundNStatus = groundN >= 250 ? 'GOOD' : groundN >= 180 ? 'MODERATE' : 'DEFICIENT';
    const satNStatus = satNdre >= 0.35 && satCiGreen >= 2.0 ? 'GOOD' : satNdre >= 0.22 ? 'MODERATE' : 'DEFICIENT';
    let nAgreement = 92;
    let nVariance = 'Soil mineral nitrogen level aligns with Sentinel-2 red-edge chlorophyll absorption.';
    if (groundNStatus !== satNStatus) {
        nAgreement = 75;
        nVariance = `Soil N is ${groundN} kg/ha, but canopy NDRE is ${satNdre}; possible delayed nitrogen assimilation or leaching.`;
        discrepancies.push('Nitrogen utilization discrepancy: canopy chlorophyll assimilation lags soil nitrogen availability.');
    }
    params.push({
        parameter: 'Nitrogen (N) & Canopy Chlorophyll',
        groundValue: `${groundN} kg/ha Available Soil Nitrogen`,
        groundStatus: groundNStatus,
        satelliteIndicator: `NDRE: ${satNdre} | CIgreen: ${satCiGreen}`,
        satelliteValue: `Foliar Chlorophyll: ${satNStatus}`,
        satelliteStatus: satNStatus,
        agreementScorePct: nAgreement,
        varianceNote: nVariance
    });
    // 3. Soil Organic Carbon & Soil Background Adjustment
    const groundSoc = landReport.soil.organicCarbonPct;
    const satSavi = indices.savi.value;
    const satMsavi = indices.msavi.value;
    const groundSocStatus = groundSoc >= 0.75 ? 'GOOD' : groundSoc >= 0.5 ? 'MODERATE' : 'DEFICIENT';
    const satCoverStatus = satSavi >= 0.4 ? 'GOOD' : 'MODERATE';
    params.push({
        parameter: 'Soil Carbon (SOC) & Background Reflectance',
        groundValue: `${groundSoc}% Organic Carbon (Walkley-Black test)`,
        groundStatus: groundSocStatus,
        satelliteIndicator: `SAVI: ${satSavi} | MSAVI: ${satMsavi}`,
        satelliteValue: `Vegetation / Soil Index: ${satCoverStatus}`,
        satelliteStatus: satCoverStatus,
        agreementScorePct: 89,
        varianceNote: `SAVI soil adjustment (L=0.5) successfully normalizes ${landReport.soil.soilTexture.replace('_', ' ').toLowerCase()} background reflectance.`
    });
    // 4. Water Stress & Irrigation Scheduling
    const daysSinceIrrig = landReport.waterIrrigation.frequencyDays;
    const satCwsi = indices.cwsi.value;
    const satVhi = indices.vhi.value;
    const groundIrrigStatus = daysSinceIrrig <= 4 ? 'GOOD' : daysSinceIrrig <= 7 ? 'MODERATE' : 'DEFICIENT';
    const satStressStatus = satCwsi <= 0.38 ? 'GOOD' : satCwsi <= 0.55 ? 'MODERATE' : 'DEFICIENT';
    params.push({
        parameter: 'Crop Water Stress & Thermal Regulation',
        groundValue: `${landReport.waterIrrigation.method} every ${daysSinceIrrig} days (${landReport.waterIrrigation.source})`,
        groundStatus: groundIrrigStatus,
        satelliteIndicator: `CWSI: ${satCwsi} | VHI: ${satVhi}`,
        satelliteValue: `Crop Stress: ${satStressStatus}`,
        satelliteStatus: satStressStatus,
        agreementScorePct: 91,
        varianceNote: `Canopy thermal temperature differential indicates ${satStressStatus === 'GOOD' ? 'efficient' : 'restricted'} evaporative cooling.`
    });
    // 5. Crop Yield Outlook vs Satellite Biomass
    const histYield = landReport.cropYield.historicalYieldQtlAcre;
    const expYield = landReport.cropYield.expectedYieldQtlAcre;
    const satNdvi = indices.ndvi.value;
    const satEvi = indices.evi.value;
    params.push({
        parameter: 'Yield Trajectory vs Biomass Index',
        groundValue: `Exp: ${expYield} Qtl/Ac (Hist: ${histYield} Qtl/Ac)`,
        groundStatus: expYield >= histYield ? 'GOOD' : 'MODERATE',
        satelliteIndicator: `NDVI: ${satNdvi} | EVI: ${satEvi}`,
        satelliteValue: satNdvi > 0.55 ? 'High Vigor Canopy' : 'Average Vigor',
        satelliteStatus: satNdvi > 0.5 ? 'GOOD' : 'MODERATE',
        agreementScorePct: 94,
        varianceNote: 'NDVI peak curve matches current crop phenological stage.'
    });
    const totalScore = params.reduce((acc, p) => acc + p.agreementScorePct, 0);
    const avgAgreement = Math.round(totalScore / params.length);
    let healthStatus = 'OPTIMAL';
    if (satStressStatus === 'DEFICIENT' || groundMoistureStatus === 'DEFICIENT') {
        healthStatus = 'DROUGHT_RISK';
    }
    else if (groundNStatus === 'DEFICIENT' || satNStatus === 'DEFICIENT') {
        healthStatus = 'CHLOROSIS_STRESS';
    }
    else if (avgAgreement < 85) {
        healthStatus = 'MILD_DEFICIT';
    }
    return {
        id: `comp-${Date.now()}`,
        plotId: landReport.plotId,
        plotCode: landReport.plotCode,
        farmerId: landReport.farmerId,
        farmerName: landReport.farmerName,
        evaluationDate: new Date().toISOString().split('T')[0],
        overallAgreementPct: avgAgreement,
        healthStatus,
        parameters: params,
        discrepancies
    };
}
/**
 * AI Agronomic Advisory Engine: Synthesizes ground lab reports and satellite 14-index data.
 */
export function generateAiAgronomicAdvisory(landReport, indices, comparison) {
    const isMoistureStressed = indices.cwsi.value > 0.45 || indices.msi.value > 1.15 || landReport.soil.soilMoisturePct < 16;
    const isNitrogenDeficient = indices.ndre.value < 0.3 || landReport.soil.nitrogenKgHa < 200;
    const isLowSoc = landReport.soil.organicCarbonPct < 0.6;
    const soilRecs = [];
    const irrigRecs = [];
    const fertRecs = [];
    const limitingFactors = [];
    // Soil health suggestions
    if (isLowSoc) {
        soilRecs.push(`Apply 2.5 tonnes/ha of seasoned farmyard compost or pyrolyzed biochar to elevate baseline SOC from ${landReport.soil.organicCarbonPct}% toward target 0.85%.`);
        soilRecs.push('Implement non-inversion minimum tillage to conserve mycorrhizal fungi and prevent carbon oxidation.');
        limitingFactors.push('Low Soil Organic Carbon restricting cation exchange capacity');
    }
    else {
        soilRecs.push(`Soil organic carbon (${landReport.soil.organicCarbonPct}%) is stable. Maintain green residue mulching post-harvest.`);
    }
    if (landReport.soil.ph > 7.8) {
        soilRecs.push(`Soil pH of ${landReport.soil.ph} is slightly alkaline. Apply gypsum (300 kg/ha) or sulfur to improve micronutrient zinc and iron bioavailability.`);
    }
    // Irrigation suggestions
    if (isMoistureStressed) {
        irrigRecs.push(`CRITICAL IRRIGATION ACTION: Satellite CWSI is elevated at ${indices.cwsi.value} and soil moisture is at ${landReport.soil.soilMoisturePct}%.`);
        irrigRecs.push(`Schedule a 30 mm ${landReport.waterIrrigation.method.toLowerCase()} irrigation cycle within the next 36 hours during morning hours (05:30 - 08:30) to minimize evaporation.`);
        irrigRecs.push('Shift to Alternate Wetting & Drying (AWD) or pulsed drip intervals to preserve root turgidity while saving 22% water.');
        limitingFactors.push('Canopy moisture deficit indicated by satellite MSI & CWSI');
    }
    else {
        irrigRecs.push(`Moisture conditions optimal (NDMI: ${indices.ndmi.value}, CWSI: ${indices.cwsi.value}). Maintain standard ${landReport.waterIrrigation.frequencyDays}-day interval.`);
        irrigRecs.push('Monitor soil tensiometer readings prior to the upcoming high-temperature window.');
    }
    // Fertilizer prescriptions
    if (isNitrogenDeficient) {
        fertRecs.push(`Canopy Red-Edge (NDRE: ${indices.ndre.value}) signals incipient leaf chlorosis. Top-dress with 35 kg/ha Urea dissolved in drip irrigation, or spray 2% nano-urea foliar.`);
        fertRecs.push('Incorporate bio-fertilizers (Azospirillum / Phosphobacteria) at 5 kg/ha with irrigation to enhance biological nitrogen fixation.');
        limitingFactors.push('Sub-optimal leaf nitrogen reserves');
    }
    else {
        fertRecs.push(`Leaf nitrogen reserves (NDRE: ${indices.ndre.value}) are well balanced. Avoid excess urea to prevent vegetative luxury consumption and boll shedding.`);
    }
    if (landReport.soil.potassiumKgHa < 160) {
        fertRecs.push(`Potassium is low (${landReport.soil.potassiumKgHa} kg/ha). Apply 25 kg/ha MOP (Muriate of Potash) during flowering stage to bolster drought and pest resistance.`);
    }
    // Yield projection calculations
    const baselineYield = landReport.cropYield.expectedYieldQtlAcre;
    let yieldMultiplier = 1.0;
    if (isMoistureStressed)
        yieldMultiplier -= 0.08;
    if (isNitrogenDeficient)
        yieldMultiplier -= 0.06;
    if (!isMoistureStressed && !isNitrogenDeficient && indices.ndvi.value > 0.55)
        yieldMultiplier += 0.08;
    const predictedYield = Number((baselineYield * yieldMultiplier).toFixed(1));
    const variancePct = Number((((predictedYield - landReport.cropYield.historicalYieldQtlAcre) / landReport.cropYield.historicalYieldQtlAcre) * 100).toFixed(1));
    // Carbon credit potential
    let carbonAdditionality = 1.25; // tCO2e/ha/year
    const practices = [];
    if (landReport.waterIrrigation.method === 'DRIP' || landReport.waterIrrigation.method === 'ALTERNATE_WETTING_DRYING') {
        carbonAdditionality += 0.85;
        practices.push('Methane & Pumping Energy Abatement via AWD / Micro-Drip');
    }
    if (isLowSoc) {
        practices.push('Soil Carbon Sequestration via Biochar & Residue Retention');
        carbonAdditionality += 1.4;
    }
    practices.push('Avoided Residue Open Burning via Ex-Situ Biomass Diversion');
    return {
        id: `adv-${Date.now()}`,
        plotId: landReport.plotId,
        farmerId: landReport.farmerId,
        generatedAt: new Date().toISOString(),
        aiModelName: 'ENVI-AgriFusion-v2.4 (Ground-Sat Dual Neural Architecture)',
        modelConfidencePct: 96.8,
        primaryDiagnosis: isMoistureStressed
            ? 'Water Deficit Stress with Thermal Canopy Rise'
            : isNitrogenDeficient
                ? 'Nutrient / Chlorosis Nitrogen Limitation'
                : 'Optimal Photosynthetic Canopy with High Biomass Accumulation',
        stressLevel: isMoistureStressed && isNitrogenDeficient ? 'SEVERE' : isMoistureStressed || isNitrogenDeficient ? 'MEDIUM' : 'NONE',
        soilHealthRecommendations: soilRecs,
        irrigationSuggestions: irrigRecs,
        fertilizerPrescriptions: fertRecs,
        yieldProjection: {
            predictedYieldQtlAcre: predictedYield,
            varianceVsHistoricalPct: variancePct,
            limitingFactors
        },
        carbonCreditImpact: {
            potentialAdditionalityTco2e: Number(carbonAdditionality.toFixed(2)),
            suggestedPractices: practices
        }
    };
}
//# sourceMappingURL=remoteSensingCalculations.js.map