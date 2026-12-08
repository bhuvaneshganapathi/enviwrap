import { z } from 'zod';
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const RegisterFarmerSchema: z.ZodObject<{
    fullName: z.ZodString;
    phone: z.ZodString;
    village: z.ZodString;
    district: z.ZodString;
    state: z.ZodString;
    consentGranted: z.ZodEffects<z.ZodBoolean, boolean, boolean>;
}, "strip", z.ZodTypeAny, {
    fullName: string;
    phone: string;
    village: string;
    district: string;
    state: string;
    consentGranted: boolean;
}, {
    fullName: string;
    phone: string;
    village: string;
    district: string;
    state: string;
    consentGranted: boolean;
}>;
export declare const CreatePlotSchema: z.ZodObject<{
    farmId: z.ZodString;
    farmerId: z.ZodString;
    plotCode: z.ZodString;
    cropSeason: z.ZodString;
    currentCrop: z.ZodString;
    coordinates: z.ZodArray<z.ZodArray<z.ZodArray<z.ZodNumber, "many">, "many">, "many">;
}, "strip", z.ZodTypeAny, {
    farmId: string;
    farmerId: string;
    plotCode: string;
    cropSeason: string;
    currentCrop: string;
    coordinates: number[][][];
}, {
    farmId: string;
    farmerId: string;
    plotCode: string;
    cropSeason: string;
    currentCrop: string;
    coordinates: number[][][];
}>;
export declare const ActivityRecordSchema: z.ZodObject<{
    plotId: z.ZodString;
    cropSeasonId: z.ZodString;
    activityType: z.ZodEnum<["FERTILISER", "TILLAGE", "COVER_CROP", "IRRIGATION", "RESIDUE"]>;
    date: z.ZodString;
    quantity: z.ZodNumber;
    unit: z.ZodString;
    details: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodAny>>;
}, "strip", z.ZodTypeAny, {
    date: string;
    plotId: string;
    cropSeasonId: string;
    activityType: "FERTILISER" | "TILLAGE" | "COVER_CROP" | "IRRIGATION" | "RESIDUE";
    quantity: number;
    unit: string;
    details: Record<string, any>;
}, {
    date: string;
    plotId: string;
    cropSeasonId: string;
    activityType: "FERTILISER" | "TILLAGE" | "COVER_CROP" | "IRRIGATION" | "RESIDUE";
    quantity: number;
    unit: string;
    details?: Record<string, any> | undefined;
}>;
export declare const ReviewActionSchema: z.ZodObject<{
    entityType: z.ZodEnum<["ACTIVITY", "SAMPLE", "BATCH", "PLOT"]>;
    entityId: z.ZodString;
    status: z.ZodEnum<["APPROVED", "REJECTED", "CORRECTION_REQUESTED"]>;
    comments: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: "APPROVED" | "REJECTED" | "CORRECTION_REQUESTED";
    entityType: "ACTIVITY" | "SAMPLE" | "BATCH" | "PLOT";
    entityId: string;
    comments: string;
}, {
    status: "APPROVED" | "REJECTED" | "CORRECTION_REQUESTED";
    entityType: "ACTIVITY" | "SAMPLE" | "BATCH" | "PLOT";
    entityId: string;
    comments: string;
}>;
export declare const BiogasReadingSchema: z.ZodObject<{
    digesterId: z.ZodString;
    gasVolumeM3: z.ZodNumber;
    methaneConcentrationPct: z.ZodNumber;
    readingSource: z.ZodEnum<["MANUAL_ENTRY", "IOT_FLOW_METER"]>;
    recordedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    digesterId: string;
    gasVolumeM3: number;
    methaneConcentrationPct: number;
    readingSource: "MANUAL_ENTRY" | "IOT_FLOW_METER";
    recordedAt?: string | undefined;
}, {
    digesterId: string;
    gasVolumeM3: number;
    methaneConcentrationPct: number;
    readingSource: "MANUAL_ENTRY" | "IOT_FLOW_METER";
    recordedAt?: string | undefined;
}>;
export declare const BiomassBatchSchema: z.ZodObject<{
    supplierName: z.ZodString;
    feedstockType: z.ZodEnum<["PADDY_STRAW", "SUGARCANE_BAGASSE", "COCONUT_SHELL", "COTTON_STALK"]>;
    grossWeightKg: z.ZodNumber;
    tareWeightKg: z.ZodNumber;
    moisturePct: z.ZodNumber;
    ashPct: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    supplierName: string;
    feedstockType: "PADDY_STRAW" | "SUGARCANE_BAGASSE" | "COCONUT_SHELL" | "COTTON_STALK";
    grossWeightKg: number;
    tareWeightKg: number;
    moisturePct: number;
    ashPct: number;
}, {
    supplierName: string;
    feedstockType: "PADDY_STRAW" | "SUGARCANE_BAGASSE" | "COCONUT_SHELL" | "COTTON_STALK";
    grossWeightKg: number;
    tareWeightKg: number;
    moisturePct: number;
    ashPct: number;
}>;
//# sourceMappingURL=index.d.ts.map