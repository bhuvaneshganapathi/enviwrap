export type UserRole = 'PLATFORM_ADMIN' | 'SUPER_ADMIN' | 'ENVIWRAP_ADMIN' | 'PROGRAMME_MGR' | 'CORPORATE_CUSTOMER' | 'CORPORATE_USER' | 'FIELD_OFFICER' | 'PARTNER_MGR' | 'FPO_MANAGER' | 'FIELD_MGR' | 'TECHNICAL_ANALYST' | 'MRV_ANALYST' | 'LABORATORY_USER' | 'SOIL_SPECIALIST' | 'DAIRY_OPERATOR' | 'BIOMASS_OPERATOR' | 'AUDITOR' | 'REVIEWER' | 'FARMER';
export interface Permission {
    id: string;
    code: string;
    name: string;
    module: string;
    description: string;
}
export interface AuditEvent {
    id: string;
    userId: string;
    userEmail: string;
    userRole: UserRole;
    action: string;
    entityType: string;
    entityId: string;
    organisationId: string;
    details?: Record<string, any>;
    timestamp: string;
    ipAddress?: string;
}
export interface ProgrammeAssignment {
    id: string;
    programmeId: string;
    userId: string;
    role: string;
    assignedAt: string;
    status: 'ACTIVE' | 'REVOKED';
}
export interface AuditReport {
    id: string;
    reportNumber: string;
    title: string;
    programmeId: string;
    reportingPeriod: string;
    generatedBy: string;
    generatedAt: string;
    netReductionTco2e: number;
    status: 'DRAFT' | 'VERIFIED' | 'PUBLISHED';
    fileUrl: string;
    fileSizeKb: number;
}
export type WorkspaceType = 'OPERATIONS' | 'FIELD' | 'REVIEW' | 'CORPORATE';
export interface User {
    id: string;
    orgId: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role: UserRole;
    status: 'ACTIVE' | 'INACTIVE';
    createdAt: string;
}
export interface Organisation {
    id: string;
    name: string;
    type: 'AGRIBUSINESS' | 'FPO' | 'BUYER' | 'LAB' | 'OPERATOR';
    status: 'ACTIVE' | 'INACTIVE';
    address?: string;
    createdAt: string;
}
export type ProgrammeVertical = 'SCOPE_3' | 'SOC' | 'DAIRY' | 'BIOMASS';
export interface Programme {
    id: string;
    orgId: string;
    name: string;
    vertical: ProgrammeVertical;
    startDate: string;
    endDate?: string;
    status: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
    targetMetric: string;
    targetValue: number;
    currentValue: number;
    enrolledFarmersCount: number;
    enrolledAreaHa: number;
    createdAt: string;
}
export interface Farmer {
    id: string;
    orgId: string;
    farmerCode: string;
    fullName: string;
    phone: string;
    village: string;
    district: string;
    state: string;
    consentRecorded: boolean;
    activeProgrammes: string[];
    createdAt: string;
}
export interface Farm {
    id: string;
    farmerId: string;
    name: string;
    totalAreaHa: number;
    plotsCount: number;
}
export interface GeoJsonPolygon {
    type: 'Polygon';
    coordinates: number[][][];
}
export interface CadastralLandDetails {
    pattaNumber: string;
    surveyNumber: string;
    district: string;
    taluk: string;
    revenueVillage: string;
    wardNumber?: string;
    blockNumber?: string;
    panchayatOrMunicipality: string;
    assemblyConstituency: string;
    parliamentaryConstituency: string;
    subRegistrarOffice: string;
    addressText: string;
    landmark?: string;
}
export interface Plot {
    id: string;
    farmId: string;
    farmerId: string;
    farmerName: string;
    plotCode: string;
    areaHa: number;
    cropSeason?: string;
    currentCrop?: string;
    status: 'ACTIVE' | 'INACTIVE' | 'PENDING_REVIEW';
    boundary: GeoJsonPolygon;
    assignedOfficerId?: string;
    cadastral?: CadastralLandDetails;
}
export type ReviewStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CORRECTION_REQUESTED';
export interface EvidenceFile {
    id: string;
    orgId: string;
    uploaderId: string;
    fileName: string;
    fileUrl: string;
    fileHash: string;
    mimeType: string;
    latitude?: number;
    longitude?: number;
    capturedAt?: string;
    createdAt: string;
    plotId?: string;
    plotCode?: string;
    geofenceStatus?: 'VERIFIED_INSIDE' | 'NEAR_BOUNDARY' | 'FLAGGED_OUTSIDE';
    geofenceDistanceMeters?: number;
    aiPracticeDetected?: string;
    aiConfidencePct?: number;
    aiTamperScore?: number;
    cameraModel?: string;
    altitudeMeters?: number;
    compassHeading?: number;
}
export type ActivityType = 'FERTILISER' | 'TILLAGE' | 'COVER_CROP' | 'IRRIGATION' | 'RESIDUE';
export interface ActivityRecord {
    id: string;
    plotId: string;
    cropSeasonId: string;
    activityType: ActivityType;
    date: string;
    quantity: number;
    unit: string;
    details: Record<string, any>;
    evidenceFiles: EvidenceFile[];
    reviewStatus: ReviewStatus;
}
export interface SatelliteObservation {
    id: string;
    plotId: string;
    acquisitionDate: string;
    provider: 'SENTINEL_2' | 'LANDSAT';
    cloudCoveragePct: number;
    meanNdvi: number;
    meanNdmi: number;
    validPixelRatio: number;
    thumbnailUrl?: string;
}
export interface CalculationRun {
    id: string;
    programmeId: string;
    reportingPeriod: string;
    methodologyVersion: string;
    factorSource: string;
    baselineTotalTco2e: number;
    projectTotalTco2e: number;
    netReductionTco2e: number;
    status: 'DRAFT' | 'CALCULATED' | 'VERIFIED';
    executedBy: string;
    executedAt: string;
}
export interface SocSample {
    id: string;
    projectId: string;
    plotId: string;
    sampleCode: string;
    collectorName: string;
    latitude: number;
    longitude: number;
    depthStartCm: number;
    depthEndCm: number;
    collectedAt: string;
    status: 'COLLECTED' | 'IN_TRANSIT' | 'AT_LAB' | 'ANALYZED';
    labResult?: {
        socPercentage: number;
        bulkDensityGcm3: number;
        labName: string;
        verifiedAt: string;
    };
}
export interface BiogasDigester {
    id: string;
    dairyFarmId: string;
    facilityName: string;
    modelType: 'FIXED_DOME' | 'FLOATING_DRUM' | 'FLEXI_BIOGAS';
    capacityM3: number;
    commissioningDate: string;
    status: 'OPERATIONAL' | 'MAINTENANCE' | 'OFFLINE';
    dailyGasProductionAvgM3: number;
    currentMethanePct: number;
}
export type FeedstockType = 'PADDY_STRAW' | 'SUGARCANE_BAGASSE' | 'COCONUT_SHELL' | 'COTTON_STALK';
export interface BiomassBatch {
    id: string;
    batchNumber: string;
    supplierName: string;
    feedstockType: FeedstockType;
    grossWeightKg: number;
    tareWeightKg: number;
    netWeightKg: number;
    moisturePct: number;
    ashPct: number;
    collectionDate: string;
    status: 'COLLECTED' | 'TESTED' | 'DISPATCHED' | 'DELIVERED';
    buyerName?: string;
    avoidedBurningTco2e?: number;
}
export interface MultispectralBands {
    blue: number;
    green: number;
    red: number;
    redEdge1: number;
    redEdge2: number;
    redEdge3: number;
    nir: number;
    redEdge4: number;
    swir1: number;
    swir2: number;
    canopyTempC?: number;
    tempWetC?: number;
    tempDryC?: number;
    vci?: number;
    tci?: number;
}
export interface RemoteSensingIndexResult {
    code: string;
    name: string;
    formula: string;
    value: number;
    status: 'OPTIMAL' | 'MODERATE' | 'STRESSED' | 'CRITICAL';
    unit?: string;
    category: 'VEGETATION' | 'CHLOROPHYLL' | 'MOISTURE_WATER' | 'DROUGHT_HEALTH';
    application: string;
    interpretation: string;
}
export interface AllRemoteSensingIndices {
    ndvi: RemoteSensingIndexResult;
    evi: RemoteSensingIndexResult;
    savi: RemoteSensingIndexResult;
    msavi: RemoteSensingIndexResult;
    gndvi: RemoteSensingIndexResult;
    ndre: RemoteSensingIndexResult;
    ciGreen: RemoteSensingIndexResult;
    ciRedEdge: RemoteSensingIndexResult;
    mtci: RemoteSensingIndexResult;
    mcari: RemoteSensingIndexResult;
    ndmi: RemoteSensingIndexResult;
    msi: RemoteSensingIndexResult;
    cwsi: RemoteSensingIndexResult;
    vhi: RemoteSensingIndexResult;
}
export interface SoilTestRecord {
    nitrogenKgHa: number;
    phosphorusKgHa: number;
    potassiumKgHa: number;
    ph: number;
    electricalConductivityDsM: number;
    organicCarbonPct: number;
    bulkDensityGcm3: number;
    soilMoisturePct: number;
    soilTexture: 'BLACK_COTTON' | 'RED_LOAM' | 'CLAY_LOAM' | 'SANDY_LOAM' | 'ALLUVIAL';
    samplingDepthCm: number;
}
export interface WaterIrrigationRecord {
    source: 'BOREWELL' | 'CANAL' | 'OPEN_WELL' | 'FARM_POND' | 'RAINFED';
    method: 'DRIP' | 'SPRINKLER' | 'ALTERNATE_WETTING_DRYING' | 'FLOOD' | 'FURROW';
    frequencyDays: number;
    waterPh: number;
    salinityPpm: number;
    waterTableDepthM: number;
    flowRateM3Hr: number;
    lastIrrigatedDate: string;
}
export interface CropYieldRecord {
    cropName: string;
    variety: string;
    sowingDate: string;
    growthStage: 'GERMINATION' | 'VEGETATIVE' | 'FLOWERING_BOLL' | 'GRAIN_FILLING' | 'MATURITY' | 'HARVEST_READY';
    historicalYieldQtlAcre: number;
    expectedYieldQtlAcre: number;
    fertilizerAppliedNotes: string;
    observedPestPressure: 'NONE' | 'LOW' | 'MODERATE' | 'HIGH';
}
export interface LandTestReport {
    id: string;
    plotId: string;
    plotCode: string;
    farmerId: string;
    farmerName: string;
    testDate: string;
    labOrOfficerName: string;
    soil: SoilTestRecord;
    waterIrrigation: WaterIrrigationRecord;
    cropYield: CropYieldRecord;
    fieldNotes?: string;
    createdAt: string;
}
export interface ParameterComparison {
    parameter: string;
    groundValue: string;
    groundStatus: 'GOOD' | 'MODERATE' | 'DEFICIENT' | 'CRITICAL';
    satelliteIndicator: string;
    satelliteValue: string;
    satelliteStatus: 'GOOD' | 'MODERATE' | 'DEFICIENT' | 'CRITICAL';
    agreementScorePct: number;
    varianceNote: string;
}
export interface GroundVsSatelliteComparison {
    id: string;
    plotId: string;
    plotCode: string;
    farmerId: string;
    farmerName: string;
    evaluationDate: string;
    overallAgreementPct: number;
    healthStatus: 'OPTIMAL' | 'MILD_DEFICIT' | 'CHLOROSIS_STRESS' | 'DROUGHT_RISK';
    parameters: ParameterComparison[];
    discrepancies: string[];
}
export interface AiAgronomicAdvisory {
    id: string;
    plotId: string;
    farmerId: string;
    generatedAt: string;
    aiModelName: string;
    modelConfidencePct: number;
    primaryDiagnosis: string;
    stressLevel: 'NONE' | 'LOW' | 'MEDIUM' | 'SEVERE';
    soilHealthRecommendations: string[];
    irrigationSuggestions: string[];
    fertilizerPrescriptions: string[];
    yieldProjection: {
        predictedYieldQtlAcre: number;
        varianceVsHistoricalPct: number;
        limitingFactors: string[];
    };
    carbonCreditImpact: {
        potentialAdditionalityTco2e: number;
        suggestedPractices: string[];
    };
}
export * from './remoteSensingCalculations.js';
export * from './tnPattaChittaData.js';
//# sourceMappingURL=index.d.ts.map