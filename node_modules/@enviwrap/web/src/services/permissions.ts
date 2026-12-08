import { UserRole } from '@enviwrap/shared-types';

export interface ModuleAccess {
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canReview: boolean;
  canApprove: boolean;
  isScopedToAssignment: boolean;
  badge: 'FULL' | 'READ' | 'CREATE' | 'VERIFY' | 'NONE';
}

export interface RolePermissions {
  // Page 4 Specific Module Permissions
  usersAndSettings: ModuleAccess;
  programmesAndOrgs: ModuleAccess;
  farmerRecords: ModuleAccess;
  fieldTasksAndActivities: ModuleAccess;
  plotMapping: ModuleAccess;
  evidenceAndDocuments: ModuleAccess;
  satelliteAndTechnical: ModuleAccess;
  laboratorySamples: ModuleAccess;
  reviewVerificationQueue: ModuleAccess;
  reportsAndExports: ModuleAccess;
  biomassProcurement: ModuleAccess;
  biomassDelivery: ModuleAccess;
  auditTrail: ModuleAccess;

  // High-level action capability flags
  canOnboardFarmer: boolean;
  canCreatePlot: boolean;
  canLogPractice: boolean;
  canUploadEvidence: boolean;
  canExecuteCalculation: boolean;
  canReviewEvidence: boolean;
  canApproveReview: boolean;
  canRegisterSocSample: boolean;
  canSubmitLabResult: boolean;
  canLogBiogas: boolean;
  canCreateBiomassBatch: boolean;
  canDispatchBiomass: boolean;
  canExportReports: boolean;
  canManageUsers: boolean;
  accessLevelDescription: string;
  roleTitle: string;
  workflowStepSummary: string[];
}

function fullAccess(): ModuleAccess {
  return { canView: true, canCreate: true, canEdit: true, canReview: true, canApprove: true, isScopedToAssignment: false, badge: 'FULL' };
}

function readOnly(isScoped = false): ModuleAccess {
  return { canView: true, canCreate: false, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: isScoped, badge: 'READ' };
}

function createEdit(isScoped = true): ModuleAccess {
  return { canView: true, canCreate: true, canEdit: true, canReview: false, canApprove: false, isScopedToAssignment: isScoped, badge: 'CREATE' };
}

function verifyOnly(isScoped = true): ModuleAccess {
  return { canView: true, canCreate: false, canEdit: false, canReview: true, canApprove: false, isScopedToAssignment: isScoped, badge: 'VERIFY' };
}

function verifyAndApprove(isScoped = true): ModuleAccess {
  return { canView: true, canCreate: false, canEdit: false, canReview: true, canApprove: true, isScopedToAssignment: isScoped, badge: 'VERIFY' };
}

function noAccess(): ModuleAccess {
  return { canView: false, canCreate: false, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: false, badge: 'NONE' };
}

export function getRolePermissions(role: UserRole): RolePermissions {
  switch (role) {
    // 6.1 Platform Administrator
    case 'SUPER_ADMIN':
    case 'PLATFORM_ADMIN':
    case 'ENVIWRAP_ADMIN':
      return {
        usersAndSettings: fullAccess(),
        programmesAndOrgs: fullAccess(),
        farmerRecords: fullAccess(),
        fieldTasksAndActivities: fullAccess(),
        plotMapping: fullAccess(),
        evidenceAndDocuments: fullAccess(),
        satelliteAndTechnical: fullAccess(),
        laboratorySamples: fullAccess(),
        reviewVerificationQueue: fullAccess(),
        reportsAndExports: fullAccess(),
        biomassProcurement: fullAccess(),
        biomassDelivery: fullAccess(),
        auditTrail: fullAccess(),
        canOnboardFarmer: true,
        canCreatePlot: true,
        canLogPractice: true,
        canUploadEvidence: true,
        canExecuteCalculation: true,
        canReviewEvidence: true,
        canApproveReview: true,
        canRegisterSocSample: true,
        canSubmitLabResult: true,
        canLogBiogas: true,
        canCreateBiomassBatch: true,
        canDispatchBiomass: true,
        canExportReports: true,
        canManageUsers: true,
        roleTitle: 'Platform Administrator',
        accessLevelDescription: 'Full Platform Access & Global Tenant Configuration',
        workflowStepSummary: [
          'Sign in to Admin Console',
          'Manage organisations & tenant configs',
          'Create & manage users across all roles',
          'Assign atomic roles & permissions',
          'Configure API integrations & settings',
          'Inspect platform-wide immutable audit events',
          'Save & commit system changes'
        ]
      };

    // 6.2 ENVIWRAP Programme Manager
    case 'PROGRAMME_MGR':
      return {
        usersAndSettings: readOnly(),
        programmesAndOrgs: fullAccess(),
        farmerRecords: fullAccess(),
        fieldTasksAndActivities: fullAccess(),
        plotMapping: fullAccess(),
        evidenceAndDocuments: fullAccess(),
        satelliteAndTechnical: readOnly(),
        laboratorySamples: fullAccess(),
        reviewVerificationQueue: verifyAndApprove(true),
        reportsAndExports: fullAccess(),
        biomassProcurement: readOnly(true),
        biomassDelivery: readOnly(true),
        auditTrail: readOnly(true),
        canOnboardFarmer: true,
        canCreatePlot: true,
        canLogPractice: true,
        canUploadEvidence: true,
        canExecuteCalculation: true,
        canReviewEvidence: true,
        canApproveReview: true,
        canRegisterSocSample: true,
        canSubmitLabResult: true,
        canLogBiogas: true,
        canCreateBiomassBatch: true,
        canDispatchBiomass: true,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'ENVIWRAP Programme Manager',
        accessLevelDescription: 'Programme Operations, Verification Approval & Reporting Authority',
        workflowStepSummary: [
          'Select assigned programme',
          'Configure programme parameters & milestones',
          'Enrol & manage participating farmers',
          'Assign field officers & partner FPOs',
          'Monitor real-time field progress',
          'Review submitted evidence & request corrections',
          'Review technical calculation outputs',
          'Approve internal verification results',
          'Publish & authorise verified reports'
        ]
      };

    // 6.3 Corporate Customer
    case 'CORPORATE_CUSTOMER':
    case 'CORPORATE_USER':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: readOnly(true),
        farmerRecords: readOnly(true),
        fieldTasksAndActivities: readOnly(true),
        plotMapping: readOnly(true),
        evidenceAndDocuments: readOnly(true),
        satelliteAndTechnical: readOnly(true),
        laboratorySamples: readOnly(true),
        reviewVerificationQueue: noAccess(),
        reportsAndExports: { canView: true, canCreate: true, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: true, badge: 'CREATE' },
        biomassProcurement: readOnly(true),
        biomassDelivery: readOnly(true),
        auditTrail: readOnly(true),
        canOnboardFarmer: false,
        canCreatePlot: false,
        canLogPractice: false,
        canUploadEvidence: false,
        canExecuteCalculation: false,
        canReviewEvidence: false,
        canApproveReview: false,
        canRegisterSocSample: false,
        canSubmitLabResult: false,
        canLogBiogas: false,
        canCreateBiomassBatch: false,
        canDispatchBiomass: false,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'Corporate Customer',
        accessLevelDescription: 'Audited Scope 3 GHG Inventory, Progress Dashboards & Exports',
        workflowStepSummary: [
          'Sign in to Corporate Customer Portal',
          'Select subscribed supply-chain programme',
          'View aggregate mitigation progress & KPI statistics',
          'Review approved & verified Scope 3 results',
          'Compare reporting periods (Q2 vs Q3 Kharif)',
          'Download authorised audit reports & certificates'
        ]
      };

    // 6.4 Field Officer
    case 'FIELD_OFFICER':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: noAccess(),
        farmerRecords: createEdit(true),
        fieldTasksAndActivities: createEdit(true),
        plotMapping: createEdit(true),
        evidenceAndDocuments: { canView: true, canCreate: true, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: true, badge: 'CREATE' },
        satelliteAndTechnical: noAccess(),
        laboratorySamples: noAccess(),
        reviewVerificationQueue: noAccess(),
        reportsAndExports: readOnly(true),
        biomassProcurement: noAccess(),
        biomassDelivery: noAccess(),
        auditTrail: noAccess(),
        canOnboardFarmer: true,
        canCreatePlot: true,
        canLogPractice: true,
        canUploadEvidence: true,
        canExecuteCalculation: false,
        canReviewEvidence: false,
        canApproveReview: false,
        canRegisterSocSample: true,
        canSubmitLabResult: false,
        canLogBiogas: true,
        canCreateBiomassBatch: true,
        canDispatchBiomass: false,
        canExportReports: false,
        canManageUsers: false,
        roleTitle: 'Field Officer',
        accessLevelDescription: 'Field Operations, Farmer Onboarding & Evidence Capture',
        workflowStepSummary: [
          'Open assigned field task list',
          'Select target farmer & plot',
          'Confirm biometric/digital consent & identity',
          'Capture season activity & practice inputs',
          'Attach timestamped photos & receipts',
          'Save offline in local cache if network is lost',
          'Sync records when internet is restored',
          'Inspect server validation feedback',
          'Correct any flagged issues requested by auditor'
        ]
      };

    // 6.5 Partner / FPO Manager
    case 'PARTNER_MGR':
    case 'FPO_MANAGER':
    case 'FIELD_MGR':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: readOnly(true),
        farmerRecords: createEdit(true),
        fieldTasksAndActivities: readOnly(true),
        plotMapping: readOnly(true),
        evidenceAndDocuments: createEdit(true),
        satelliteAndTechnical: noAccess(),
        laboratorySamples: noAccess(),
        reviewVerificationQueue: noAccess(),
        reportsAndExports: readOnly(true),
        biomassProcurement: noAccess(),
        biomassDelivery: noAccess(),
        auditTrail: noAccess(),
        canOnboardFarmer: true,
        canCreatePlot: true,
        canLogPractice: true,
        canUploadEvidence: true,
        canExecuteCalculation: false,
        canReviewEvidence: false,
        canApproveReview: false,
        canRegisterSocSample: true,
        canSubmitLabResult: false,
        canLogBiogas: true,
        canCreateBiomassBatch: true,
        canDispatchBiomass: false,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'Partner / FPO Manager',
        accessLevelDescription: 'Farmer Network Coordination & Field Team Oversight',
        workflowStepSummary: [
          'Open partner coordinator dashboard',
          'View assigned FPO cluster network',
          'Manage member farmer & field team profiles',
          'Coordinate field plot surveying assignments',
          'Monitor task completion across villages',
          'Resolve & escalate field blockers',
          'Submit network progress update to programme manager'
        ]
      };

    // 6.6 Technical Analyst
    case 'TECHNICAL_ANALYST':
    case 'MRV_ANALYST':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: readOnly(true),
        farmerRecords: readOnly(true),
        fieldTasksAndActivities: readOnly(true),
        plotMapping: readOnly(true),
        evidenceAndDocuments: readOnly(true),
        satelliteAndTechnical: fullAccess(),
        laboratorySamples: readOnly(true),
        reviewVerificationQueue: verifyOnly(true),
        reportsAndExports: readOnly(true),
        biomassProcurement: noAccess(),
        biomassDelivery: noAccess(),
        auditTrail: readOnly(true),
        canOnboardFarmer: false,
        canCreatePlot: false,
        canLogPractice: false,
        canUploadEvidence: true,
        canExecuteCalculation: true,
        canReviewEvidence: true,
        canApproveReview: false,
        canRegisterSocSample: false,
        canSubmitLabResult: false,
        canLogBiogas: false,
        canCreateBiomassBatch: false,
        canDispatchBiomass: false,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'Technical Analyst',
        accessLevelDescription: 'Remote Sensing, Spatial Processing & IPCC Quantification Engine',
        workflowStepSummary: [
          'Select assigned programme',
          'Open GIS plot explorer',
          'Review Sentinel-2 NDVI & NDMI observations',
          'Check input data quality & boundary geometry',
          'Apply approved methodology (IPCC Tier 2)',
          'Calculate net reduction results & uncertainty bounds',
          'Review model warnings & factor disclosures',
          'Submit technical outputs for internal audit'
        ]
      };

    // 6.7 Laboratory User
    case 'LABORATORY_USER':
    case 'SOIL_SPECIALIST':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: noAccess(),
        farmerRecords: noAccess(),
        fieldTasksAndActivities: noAccess(),
        plotMapping: noAccess(),
        evidenceAndDocuments: { canView: true, canCreate: true, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: true, badge: 'CREATE' },
        satelliteAndTechnical: noAccess(),
        laboratorySamples: createEdit(true),
        reviewVerificationQueue: noAccess(),
        reportsAndExports: readOnly(true),
        biomassProcurement: noAccess(),
        biomassDelivery: noAccess(),
        auditTrail: noAccess(),
        canOnboardFarmer: false,
        canCreatePlot: false,
        canLogPractice: false,
        canUploadEvidence: true,
        canExecuteCalculation: false,
        canReviewEvidence: false,
        canApproveReview: false,
        canRegisterSocSample: true,
        canSubmitLabResult: true,
        canLogBiogas: false,
        canCreateBiomassBatch: false,
        canDispatchBiomass: false,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'Laboratory User (ICAR-TNAU)',
        accessLevelDescription: 'Soil Core Intake, Walkley-Black Testing & Certificate Ingestion',
        workflowStepSummary: [
          'Open assigned sample queue',
          'Select soil core sample',
          'Verify sample barcode & depth metadata (0-30cm)',
          'Enter Walkley-Black & dry combustion test values',
          'Attach certified laboratory report PDF',
          'Submit certified results to MRV chain',
          'Respond to auditor clarification requests'
        ]
      };

    // 6.8 Reviewer / Auditor
    case 'AUDITOR':
    case 'REVIEWER':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: readOnly(true),
        farmerRecords: readOnly(true),
        fieldTasksAndActivities: readOnly(true),
        plotMapping: readOnly(true),
        evidenceAndDocuments: verifyOnly(true),
        satelliteAndTechnical: readOnly(true),
        laboratorySamples: verifyOnly(true),
        reviewVerificationQueue: verifyOnly(true),
        reportsAndExports: readOnly(true),
        biomassProcurement: readOnly(true),
        biomassDelivery: readOnly(true),
        auditTrail: readOnly(true),
        canOnboardFarmer: false,
        canCreatePlot: false,
        canLogPractice: false,
        canUploadEvidence: false,
        canExecuteCalculation: false,
        canReviewEvidence: true,
        canApproveReview: true,
        canRegisterSocSample: false,
        canSubmitLabResult: false,
        canLogBiogas: false,
        canCreateBiomassBatch: false,
        canDispatchBiomass: false,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'Reviewer / Independent Auditor',
        accessLevelDescription: 'Independent Verification Desk, Evidence Inspection & Audit Trail',
        workflowStepSummary: [
          'Open assigned verification queue',
          'Select field practice record & evidence file',
          'Inspect invoices, photos & geotag history',
          'Check completeness & Sentinel-2 consistency',
          'Accept record or document auditor findings',
          'Request correction from field officer if needed',
          'Re-check corrected submission',
          'Close review & seal immutable audit record'
        ]
      };

    // 6.9 Biomass Operator
    case 'BIOMASS_OPERATOR':
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: noAccess(),
        farmerRecords: noAccess(),
        fieldTasksAndActivities: noAccess(),
        plotMapping: noAccess(),
        evidenceAndDocuments: { canView: true, canCreate: true, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: true, badge: 'CREATE' },
        satelliteAndTechnical: noAccess(),
        laboratorySamples: noAccess(),
        reviewVerificationQueue: noAccess(),
        reportsAndExports: readOnly(true),
        biomassProcurement: createEdit(true),
        biomassDelivery: createEdit(true),
        auditTrail: noAccess(),
        canOnboardFarmer: false,
        canCreatePlot: false,
        canLogPractice: false,
        canUploadEvidence: true,
        canExecuteCalculation: false,
        canReviewEvidence: false,
        canApproveReview: false,
        canRegisterSocSample: false,
        canSubmitLabResult: false,
        canLogBiogas: false,
        canCreateBiomassBatch: true,
        canDispatchBiomass: true,
        canExportReports: true,
        canManageUsers: false,
        roleTitle: 'Biomass Supply Chain Operator',
        accessLevelDescription: 'Weighbridge Gross/Tare Capture, Quality Testing & Dispatch Lineage',
        workflowStepSummary: [
          'Open biomass supply workspace',
          'Manage supplier FPOs & buyer plant profiles',
          'Record crop residue availability & procurement',
          'Create collection batch',
          'Capture certified weighbridge gross/tare scales',
          'Record moisture % and ash % quality tests',
          'Update bulk residue inventory',
          'Dispatch shipment with digital delivery slip',
          'Record destination delivery acceptance'
        ]
      };

    // 6.10 Farmer (Future Limited Self-Service)
    case 'FARMER':
    default:
      return {
        usersAndSettings: noAccess(),
        programmesAndOrgs: noAccess(),
        farmerRecords: readOnly(true),
        fieldTasksAndActivities: createEdit(true),
        plotMapping: readOnly(true),
        evidenceAndDocuments: { canView: true, canCreate: true, canEdit: false, canReview: false, canApprove: false, isScopedToAssignment: true, badge: 'CREATE' },
        satelliteAndTechnical: noAccess(),
        laboratorySamples: noAccess(),
        reviewVerificationQueue: noAccess(),
        reportsAndExports: readOnly(true),
        biomassProcurement: noAccess(),
        biomassDelivery: noAccess(),
        auditTrail: noAccess(),
        canOnboardFarmer: false,
        canCreatePlot: false,
        canLogPractice: true,
        canUploadEvidence: true,
        canExecuteCalculation: false,
        canReviewEvidence: false,
        canApproveReview: false,
        canRegisterSocSample: false,
        canSubmitLabResult: false,
        canLogBiogas: false,
        canCreateBiomassBatch: false,
        canDispatchBiomass: false,
        canExportReports: false,
        canManageUsers: false,
        roleTitle: 'Farmer (Self-Service Portal)',
        accessLevelDescription: 'Participant View, Farm Plots, Declared Activities & Status',
        workflowStepSummary: [
          'Sign in with farmer identity code',
          'Open farmer personal portal',
          'View registered farm profile & plot boundaries',
          'View enrolled climate programme details',
          'View practice submissions & verification status',
          'Respond to auditor clarification requests',
          'Submit requested supporting receipts',
          'View carbon credit acknowledgement'
        ]
      };
  }
}
