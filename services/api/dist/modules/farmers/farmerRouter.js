"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.farmerRouter = void 0;
const express_1 = require("express");
const mockDb_js_1 = require("../../shared/mockDb.js");
const auth_js_1 = require("../../middleware/auth.js");
const validation_1 = require("@enviwrap/validation");
exports.farmerRouter = (0, express_1.Router)();
const DISTRICT_COORDS = {
    Coimbatore: [77.1345, 11.2336],
    Tiruppur: [77.3411, 11.1085],
    Erode: [77.7172, 11.3410],
    Thanjavur: [79.1378, 10.7870],
    Salem: [78.1460, 11.6643],
    Madurai: [78.1198, 9.9252],
    Pollachi: [77.0087, 10.6609]
};
exports.farmerRouter.get('/', auth_js_1.authenticate, (req, res) => {
    const { search } = req.query;
    let items = [...mockDb_js_1.db.farmers];
    if (search && typeof search === 'string') {
        const q = search.toLowerCase();
        items = items.filter(f => f.fullName.toLowerCase().includes(q) ||
            f.farmerCode.toLowerCase().includes(q) ||
            f.village.toLowerCase().includes(q));
    }
    return res.json(items);
});
exports.farmerRouter.get('/:id', auth_js_1.authenticate, (req, res) => {
    const farmer = mockDb_js_1.db.farmers.find(f => f.id === req.params.id);
    if (!farmer)
        return res.status(404).json({ error: 'Farmer not found' });
    const farms = mockDb_js_1.db.farms.filter(f => f.farmerId === farmer.id);
    const plots = mockDb_js_1.db.plots.filter(p => p.farmerId === farmer.id);
    return res.json({
        farmer,
        farms,
        plots
    });
});
// Comprehensive Farmer Signup & Full Onboarding Endpoint (Public Self-Signup or Field Officer Onboarding)
exports.farmerRouter.post('/signup', (req, res) => {
    const { fullName, phone, email, password, fpoOrgName, village, taluk, district = 'Coimbatore', state = 'Tamil Nadu', pattaNumber, surveyNumber, areaAcres, areaHa, primaryCrop = 'Cotton (MCU-5)', cropSeason = '2026 Kharif', soilTexture = 'BLACK_COTTON', irrigationSource = 'BOREWELL', activeProgrammes = ['prg-scope3-cotton', 'prg-soc-pollachi'], consentGranted } = req.body || {};
    if (!fullName || String(fullName).trim().length < 2) {
        return res.status(400).json({ error: 'Full legal farmer name is required.' });
    }
    const normalizedPhone = String(phone || '').replace(/\D/g, '');
    if (!/^[0-9]{10}$/.test(normalizedPhone)) {
        return res.status(400).json({ error: 'Valid 10-digit primary mobile number is required.' });
    }
    if (!village || !district) {
        return res.status(400).json({ error: 'Village and District details are required.' });
    }
    if (!consentGranted) {
        return res.status(400).json({ error: 'Digital participation consent is required before enrollment.' });
    }
    const existingPhone = mockDb_js_1.db.farmers.find(f => f.phone.replace(/\D/g, '').endsWith(normalizedPhone));
    if (existingPhone) {
        return res.status(409).json({
            error: `A farmer account is already registered with mobile ${normalizedPhone} (Code: ${existingPhone.farmerCode}).`
        });
    }
    const ts = Date.now();
    const cleanName = String(fullName).trim();
    const nameParts = cleanName.split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || '';
    const districtCode = String(district).slice(0, 3).toUpperCase();
    const talukCode = String(taluk || village).slice(0, 3).toUpperCase();
    const numericTag = Math.floor(1000 + Math.random() * 8999);
    const farmerId = `frm-${ts}`;
    const farmId = `farm-${ts}`;
    const plotId = `plot-${ts}`;
    const computedHa = Number(areaHa) > 0 ? Number(Number(areaHa).toFixed(2)) : Number(((Number(areaAcres) || 2.5) * 0.4047).toFixed(2));
    const farmerEmail = email && String(email).trim()
        ? String(email).trim().toLowerCase()
        : `${firstName.toLowerCase().replace(/[^a-z0-9]/g, '')}.${numericTag}@kovai-fpo.com`;
    const newFarmer = {
        id: farmerId,
        orgId: 'org-kovai-fpo',
        farmerCode: `TN-${districtCode}-2026-${numericTag}`,
        fullName: cleanName,
        phone: `+91 ${normalizedPhone.slice(0, 5)} ${normalizedPhone.slice(5)}`,
        village: String(village).trim(),
        district: String(district).trim(),
        state: String(state).trim(),
        consentRecorded: true,
        activeProgrammes: Array.isArray(activeProgrammes) && activeProgrammes.length > 0 ? activeProgrammes : ['prg-scope3-cotton'],
        createdAt: new Date().toISOString()
    };
    const newFarm = {
        id: farmId,
        farmerId,
        name: `${cleanName} Agricultural Holding`,
        totalAreaHa: computedHa,
        plotsCount: 1
    };
    const [baseLng, baseLat] = DISTRICT_COORDS[district] || [77.1345 + (Math.random() - 0.5) * 0.04, 11.2336 + (Math.random() - 0.5) * 0.04];
    const jitterLng = baseLng + (Math.random() - 0.5) * 0.025;
    const jitterLat = baseLat + (Math.random() - 0.5) * 0.025;
    const newPlot = {
        id: plotId,
        farmId,
        farmerId,
        farmerName: cleanName,
        plotCode: `PLT-${districtCode}-${talukCode}-${String(numericTag).slice(-2)}`,
        areaHa: computedHa,
        cropSeason: String(cropSeason),
        currentCrop: String(primaryCrop),
        status: 'ACTIVE',
        boundary: {
            type: 'Polygon',
            coordinates: [
                [
                    [Number((jitterLng - 0.002).toFixed(4)), Number((jitterLat - 0.002).toFixed(4))],
                    [Number((jitterLng + 0.0025).toFixed(4)), Number((jitterLat + 0.002).toFixed(4))],
                    [Number((jitterLng + 0.0035).toFixed(4)), Number((jitterLat + 0.0005).toFixed(4))],
                    [Number((jitterLng - 0.0005).toFixed(4)), Number((jitterLat - 0.003).toFixed(4))],
                    [Number((jitterLng - 0.002).toFixed(4)), Number((jitterLat - 0.002).toFixed(4))]
                ]
            ]
        },
        cadastral: {
            pattaNumber: String(pattaNumber || Math.floor(1100 + Math.random() * 2800)),
            surveyNumber: String(surveyNumber || `SF No. ${Math.floor(100 + Math.random() * 300)}/1A`),
            district: String(district).trim(),
            taluk: String(taluk || `${village} Taluk`).trim(),
            revenueVillage: String(village).trim(),
            wardNumber: 'Ward 04',
            blockNumber: 'Block 02',
            panchayatOrMunicipality: `${String(village).trim()} Village Panchayat`,
            assemblyConstituency: 'Regional Agricultural Cluster',
            parliamentaryConstituency: String(district).trim(),
            subRegistrarOffice: `${String(taluk || district).trim()} SRO`,
            addressText: `${surveyNumber || 'Survey Field'}, ${String(village).trim()}, ${String(district).trim()}, ${String(state).trim()}`,
            landmark: `${fpoOrgName || 'Kovai Agro Producers FPO'} Member Parcel`
        }
    };
    const textureBaselineSoc = {
        BLACK_COTTON: 0.56,
        RED_LOAM: 0.64,
        ALLUVIAL: 0.72
    };
    const baselineSoc = textureBaselineSoc[soilTexture] || 0.58;
    const newLandReport = {
        id: `ltr-${ts}`,
        plotId,
        plotCode: newPlot.plotCode,
        farmerId,
        farmerName: cleanName,
        testDate: new Date().toISOString().split('T')[0],
        labOrOfficerName: 'Automated Onboarding Baseline (ICAR-TNAU Protocol)',
        soil: {
            nitrogenKgHa: 230,
            phosphorusKgHa: 30,
            potassiumKgHa: 185,
            ph: 7.2,
            electricalConductivityDsM: 0.39,
            organicCarbonPct: baselineSoc,
            bulkDensityGcm3: soilTexture === 'RED_LOAM' ? 1.24 : 1.29,
            soilMoisturePct: 21.5,
            soilTexture,
            samplingDepthCm: 15
        },
        waterIrrigation: {
            source: irrigationSource,
            method: irrigationSource === 'CANAL' ? 'ALTERNATE_WETTING_DRYING' : 'DRIP',
            frequencyDays: 4,
            waterPh: 7.3,
            salinityPpm: 380,
            waterTableDepthM: 24.0,
            flowRateM3Hr: 12.0,
            lastIrrigatedDate: new Date().toISOString().split('T')[0]
        },
        cropYield: {
            cropName: String(primaryCrop),
            variety: 'Certified High-Yield Cultivar',
            sowingDate: new Date().toISOString().split('T')[0],
            growthStage: 'VEGETATIVE',
            historicalYieldQtlAcre: 11.0,
            expectedYieldQtlAcre: 13.5,
            fertilizerAppliedNotes: 'Registered during initial parcel onboarding',
            observedPestPressure: 'LOW'
        },
        fieldNotes: `Onboarded via Farmer Enrollment Portal (${fpoOrgName || 'Kovai Agro Producers FPO'})`,
        createdAt: new Date().toISOString()
    };
    const newUser = {
        id: `usr-frm-${ts}`,
        orgId: 'org-kovai-fpo',
        email: farmerEmail,
        firstName,
        lastName,
        phone: newFarmer.phone,
        role: 'FARMER',
        status: 'ACTIVE',
        createdAt: new Date().toISOString()
    };
    mockDb_js_1.db.farmers.unshift(newFarmer);
    mockDb_js_1.db.farms.unshift(newFarm);
    mockDb_js_1.db.plots.unshift(newPlot);
    mockDb_js_1.db.landTestReports.unshift(newLandReport);
    mockDb_js_1.db.users.unshift(newUser);
    if (password && String(password).trim().length >= 6) {
        mockDb_js_1.db.userCredentials[farmerEmail] = String(password).trim();
    }
    else {
        mockDb_js_1.db.userCredentials[farmerEmail] = 'password123';
    }
    mockDb_js_1.db.logAuditEvent({
        userId: newUser.id,
        userEmail: farmerEmail,
        userRole: 'FARMER',
        action: 'FARMER_SIGNUP_ENROLLED',
        entityType: 'FARMER',
        entityId: farmerId,
        organisationId: 'org-kovai-fpo',
        details: {
            farmerCode: newFarmer.farmerCode,
            plotCode: newPlot.plotCode,
            areaHa: computedHa,
            district: newFarmer.district
        }
    });
    mockDb_js_1.db.persist();
    return res.status(201).json({
        farmer: newFarmer,
        farm: newFarm,
        plot: newPlot,
        userAccount: {
            id: newUser.id,
            email: farmerEmail,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            role: 'FARMER',
            orgId: newUser.orgId,
            orgName: fpoOrgName || 'Kovai Agro Producers FPO'
        }
    });
});
exports.farmerRouter.post('/', auth_js_1.authenticate, (0, auth_js_1.requireRoles)(['SUPER_ADMIN', 'ENVIWRAP_ADMIN', 'PROGRAMME_MGR', 'FIELD_MGR', 'FIELD_OFFICER']), (req, res) => {
    const parsed = validation_1.RegisterFarmerSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
    }
    const { fullName, phone, village, district, state } = parsed.data;
    // Deduplication check
    const existing = mockDb_js_1.db.farmers.find(f => f.phone === phone);
    if (existing) {
        return res.status(409).json({
            error: `Farmer already exists with phone ${phone} (Code: ${existing.farmerCode})`
        });
    }
    const newFarmer = {
        id: `frm-${Date.now()}`,
        orgId: req.user.orgId,
        farmerCode: `TN-CBE-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName,
        phone,
        village,
        district,
        state,
        consentRecorded: true,
        activeProgrammes: [],
        createdAt: new Date().toISOString()
    };
    mockDb_js_1.db.farmers.unshift(newFarmer);
    mockDb_js_1.db.persist();
    return res.status(201).json(newFarmer);
});
