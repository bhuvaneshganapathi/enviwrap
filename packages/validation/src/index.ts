import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const RegisterFarmerSchema = z.object({
  fullName: z.string().min(2, 'Full name required'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Must be a 10-digit mobile number'),
  village: z.string().min(1, 'Village required'),
  district: z.string().min(1, 'District required'),
  state: z.string().min(1, 'State required'),
  consentGranted: z.boolean().refine(val => val === true, 'Consent is mandatory')
});

export const CreatePlotSchema = z.object({
  farmId: z.string().min(1),
  farmerId: z.string().min(1),
  plotCode: z.string().min(1, 'Plot code required'),
  cropSeason: z.string().min(1, 'Crop season required'),
  currentCrop: z.string().min(1, 'Crop type required'),
  coordinates: z.array(z.array(z.array(z.number()))).min(1, 'Polygon coordinates required')
});

export const ActivityRecordSchema = z.object({
  plotId: z.string().min(1),
  cropSeasonId: z.string().min(1),
  activityType: z.enum(['FERTILISER', 'TILLAGE', 'COVER_CROP', 'IRRIGATION', 'RESIDUE']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  quantity: z.number().min(0, 'Quantity cannot be negative'),
  unit: z.string().min(1, 'Unit required'),
  details: z.record(z.any()).default({})
});

export const ReviewActionSchema = z.object({
  entityType: z.enum(['ACTIVITY', 'SAMPLE', 'BATCH', 'PLOT']),
  entityId: z.string().min(1),
  status: z.enum(['APPROVED', 'REJECTED', 'CORRECTION_REQUESTED']),
  comments: z.string().min(3, 'Review remarks required')
});

export const BiogasReadingSchema = z.object({
  digesterId: z.string().min(1),
  gasVolumeM3: z.number().positive('Gas volume must be greater than 0'),
  methaneConcentrationPct: z.number().min(0).max(100),
  readingSource: z.enum(['MANUAL_ENTRY', 'IOT_FLOW_METER']),
  recordedAt: z.string().optional()
});

export const BiomassBatchSchema = z.object({
  supplierName: z.string().min(2, 'Supplier name required'),
  feedstockType: z.enum(['PADDY_STRAW', 'SUGARCANE_BAGASSE', 'COCONUT_SHELL', 'COTTON_STALK']),
  grossWeightKg: z.number().positive(),
  tareWeightKg: z.number().min(0),
  moisturePct: z.number().min(0).max(100),
  ashPct: z.number().min(0).max(100)
});
