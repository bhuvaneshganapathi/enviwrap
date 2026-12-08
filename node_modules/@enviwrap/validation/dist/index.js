"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BiomassBatchSchema = exports.BiogasReadingSchema = exports.ReviewActionSchema = exports.ActivityRecordSchema = exports.CreatePlotSchema = exports.RegisterFarmerSchema = exports.LoginSchema = void 0;
const zod_1 = require("zod");
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters')
});
exports.RegisterFarmerSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2, 'Full name required'),
    phone: zod_1.z.string().regex(/^[0-9]{10}$/, 'Must be a 10-digit mobile number'),
    village: zod_1.z.string().min(1, 'Village required'),
    district: zod_1.z.string().min(1, 'District required'),
    state: zod_1.z.string().min(1, 'State required'),
    consentGranted: zod_1.z.boolean().refine(val => val === true, 'Consent is mandatory')
});
exports.CreatePlotSchema = zod_1.z.object({
    farmId: zod_1.z.string().min(1),
    farmerId: zod_1.z.string().min(1),
    plotCode: zod_1.z.string().min(1, 'Plot code required'),
    cropSeason: zod_1.z.string().min(1, 'Crop season required'),
    currentCrop: zod_1.z.string().min(1, 'Crop type required'),
    coordinates: zod_1.z.array(zod_1.z.array(zod_1.z.array(zod_1.z.number()))).min(1, 'Polygon coordinates required')
});
exports.ActivityRecordSchema = zod_1.z.object({
    plotId: zod_1.z.string().min(1),
    cropSeasonId: zod_1.z.string().min(1),
    activityType: zod_1.z.enum(['FERTILISER', 'TILLAGE', 'COVER_CROP', 'IRRIGATION', 'RESIDUE']),
    date: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    quantity: zod_1.z.number().min(0, 'Quantity cannot be negative'),
    unit: zod_1.z.string().min(1, 'Unit required'),
    details: zod_1.z.record(zod_1.z.any()).default({})
});
exports.ReviewActionSchema = zod_1.z.object({
    entityType: zod_1.z.enum(['ACTIVITY', 'SAMPLE', 'BATCH', 'PLOT']),
    entityId: zod_1.z.string().min(1),
    status: zod_1.z.enum(['APPROVED', 'REJECTED', 'CORRECTION_REQUESTED']),
    comments: zod_1.z.string().min(3, 'Review remarks required')
});
exports.BiogasReadingSchema = zod_1.z.object({
    digesterId: zod_1.z.string().min(1),
    gasVolumeM3: zod_1.z.number().positive('Gas volume must be greater than 0'),
    methaneConcentrationPct: zod_1.z.number().min(0).max(100),
    readingSource: zod_1.z.enum(['MANUAL_ENTRY', 'IOT_FLOW_METER']),
    recordedAt: zod_1.z.string().optional()
});
exports.BiomassBatchSchema = zod_1.z.object({
    supplierName: zod_1.z.string().min(2, 'Supplier name required'),
    feedstockType: zod_1.z.enum(['PADDY_STRAW', 'SUGARCANE_BAGASSE', 'COCONUT_SHELL', 'COTTON_STALK']),
    grossWeightKg: zod_1.z.number().positive(),
    tareWeightKg: zod_1.z.number().min(0),
    moisturePct: zod_1.z.number().min(0).max(100),
    ashPct: zod_1.z.number().min(0).max(100)
});
//# sourceMappingURL=index.js.map