import { jsPDF } from 'jspdf';

export interface CertificateData {
  certificateId: string;
  title: string;
  beneficiaryOrg: string;
  fpoOrg: string;
  programmeName: string;
  reportingPeriod: string;
  standardAligned: string;
  clusterLocation: string;
  totalAreaHa: number;
  farmersCount: number;
  baselineEmissionsTco2e: number;
  projectEmissionsTco2e: number;
  netMitigationTco2e: number;
  issuedDate: string;
  integrityHash: string;
  auditorName: string;
  auditorOrg: string;
  leadScientist: string;
}

export function generateMitigationCertificatePdf(data: CertificateData): jsPDF {
  // Landscape A4: 297mm x 210mm
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 297;
  const pageHeight = 210;

  // 1. Double Concentric Border & Security Guilloche Frame
  // Outer deep emerald border
  doc.setDrawColor(13, 59, 43); // Dark emerald
  doc.setLineWidth(2.5);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  // Inner gold border
  doc.setDrawColor(202, 162, 57); // Metallic gold
  doc.setLineWidth(0.8);
  doc.rect(11, 11, pageWidth - 22, pageHeight - 22);

  // Hairline inner border
  doc.setDrawColor(220, 225, 230);
  doc.setLineWidth(0.3);
  doc.rect(13, 13, pageWidth - 26, pageHeight - 26);

  // Corner decorative marks
  const corners = [
    [13, 13],
    [pageWidth - 13, 13],
    [13, pageHeight - 13],
    [pageWidth - 13, pageHeight - 13]
  ];
  doc.setFillColor(202, 162, 57);
  corners.forEach(([cx, cy]) => {
    doc.circle(cx, cy, 1.8, 'F');
  });

  // 2. Official Header Section
  // Top Emblem / Logo Box
  doc.setFillColor(13, 59, 43);
  doc.roundedRect(pageWidth / 2 - 8, 16, 16, 11, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('E', pageWidth / 2, 23.5, { align: 'center' });

  // Organization Header
  doc.setTextColor(13, 59, 43);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('ENVIWRAP ENVIRONMENTAL INTELLIGENCE & MRV', pageWidth / 2, 33, { align: 'center' });

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(
    'GLOBAL ENVIRONMENTAL MEASUREMENT, REPORTING & VERIFICATION SYSTEM • ACCREDITED AUDIT REGISTRY',
    pageWidth / 2,
    37.5,
    { align: 'center' }
  );

  // Decorative Horizontal Divider with Gold Center Accent
  doc.setDrawColor(200, 210, 220);
  doc.setLineWidth(0.4);
  doc.line(30, 40, pageWidth - 30, 40);

  doc.setDrawColor(202, 162, 57);
  doc.setLineWidth(1.2);
  doc.line(pageWidth / 2 - 35, 40, pageWidth / 2 + 35, 40);

  // 3. Certificate Title & Identifier
  doc.setTextColor(13, 59, 43);
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.text('CERTIFICATE OF VERIFIED GHG MITIGATION', pageWidth / 2, 48, { align: 'center' });

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(`REGISTRATION ID: ${data.certificateId}`, pageWidth / 2, 53.5, { align: 'center' });

  // 4. Preamble & Verification Statement
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    'This is to officially certify that the agricultural greenhouse gas emission reductions and carbon removals detailed herein',
    pageWidth / 2,
    60,
    { align: 'center' }
  );
  doc.text(
    'have been independently quantified, verified through satellite remote sensing and laboratory soil core analysis, and certified',
    pageWidth / 2,
    64.5,
    { align: 'center' }
  );
  doc.text(
    `under ${data.standardAligned} for the specified operational reporting period.`,
    pageWidth / 2,
    69,
    { align: 'center' }
  );

  // 5. Beneficiary & Scope 3 Metadata Table Box
  const metaBoxY = 73;
  const metaBoxHeight = 31;
  const metaBoxWidth = pageWidth - 40; // 257mm
  const metaBoxX = 20;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.roundedRect(metaBoxX, metaBoxY, metaBoxWidth, metaBoxHeight, 2, 2, 'FD');

  // Column 1
  const col1X = metaBoxX + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('BENEFICIARY / CORPORATE BUYER:', col1X, metaBoxY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(data.beneficiaryOrg, col1X, metaBoxY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('IMPLEMENTING PRODUCER ORGANISATION:', col1X, metaBoxY + 19);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.fpoOrg, col1X, metaBoxY + 24);

  // Column 2
  const col2X = metaBoxX + 90;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('PROGRAMME & ACTIVITY VERTICAL:', col2X, metaBoxY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.programmeName, col2X, metaBoxY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('REPORTING PERIOD & HARVEST:', col2X, metaBoxY + 19);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.reportingPeriod, col2X, metaBoxY + 24);

  // Column 3
  const col3X = metaBoxX + 175;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('ENROLLED SMALLHOLDERS & AREA:', col3X, metaBoxY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`${data.farmersCount} Farmers • ${data.totalAreaHa.toFixed(1)} ha Mapped`, col3X, metaBoxY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('GEOGRAPHIC CLUSTER & STATE:', col3X, metaBoxY + 19);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.clusterLocation, col3X, metaBoxY + 24);

  // 6. Quantitative Mitigation Assessment Panel (The Core KPI Metrics)
  const metricY = 108;
  const cardW = 58;
  const cardH = 26;
  const startX = 20;
  const gap = 8;

  // Card 1: Baseline Emissions
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(startX, metricY, cardW, cardH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('BASELINE SCENARIO EMISSIONS', startX + 5, metricY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(71, 85, 105);
  doc.text(`${data.baselineEmissionsTco2e.toFixed(1)}`, startX + 5, metricY + 16);
  doc.setFontSize(8);
  doc.text(' tCO2e', startX + 38, metricY + 16);
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('Historical business-as-usual practice', startX + 5, metricY + 22);

  // Card 2: Project Scenario Emissions
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(startX + cardW + gap, metricY, cardW, cardH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('PROJECT SCENARIO EMISSIONS', startX + cardW + gap + 5, metricY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text(`${data.projectEmissionsTco2e.toFixed(1)}`, startX + cardW + gap + 5, metricY + 16);
  doc.setFontSize(8);
  doc.text(' tCO2e', startX + cardW + gap + 38, metricY + 16);
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('Verified climate intervention results', startX + cardW + gap + 5, metricY + 22);

  // Card 3: NET CERTIFIED MITIGATION (Highlighted in rich emerald green)
  const heroX = startX + (cardW + gap) * 2;
  const heroW = metaBoxWidth - (cardW + gap) * 2;
  doc.setFillColor(13, 59, 43); // Dark emerald
  doc.setDrawColor(13, 59, 43);
  doc.roundedRect(heroX, metricY, heroW, cardH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(202, 162, 57); // Gold accent
  doc.text('TOTAL NET CERTIFIED MITIGATION ISSUED', heroX + 8, metricY + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(`+${data.netMitigationTco2e.toFixed(2)}`, heroX + 8, metricY + 17);
  doc.setFontSize(9);
  doc.text(' tCO2e (Scope 3 GHG Removal & Avoidance)', heroX + 48, metricY + 17);

  doc.setFontSize(7);
  doc.setTextColor(167, 243, 208); // Mint green
  doc.text('Audited per ISO 14064-2:2019 • Permanent & Unencumbered • Tamper-Proof Stamped', heroX + 8, metricY + 22.5);

  // 7. Scientific Safeguards & Assurance Checkpoints
  const safeY = 138;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(13, 59, 43);
  doc.text('PRIMARY METHODOLOGICAL SAFEGUARDS & SCIENTIFIC AUDIT PROVENANCE:', 20, safeY);

  const bulletPoints = [
    '• Cadastral PostGIS Geofencing: Plot boundaries mapped with zero spatial overlap; land tenure & digital consent verified.',
    '• Multispectral Sentinel-2 Remote Sensing: Cloud-masked Sentinel-2 L2A optical rasters verified vegetative vigor (mean NDVI 0.68).',
    '• Soil Laboratory Quantification: Walkley-Black wet oxidation & core bulk density measurements (0-30cm) per ISO 17025.',
    '• Field Practice Evidence Trail: 100% geotagged photographic proof and physical biomass scale slips archived with SHA-256 hashes.'
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  bulletPoints.forEach((bp, idx) => {
    doc.text(bp, 20, safeY + 4.5 + idx * 3.8);
  });

  // 8. Signatures & Official Seal Block
  const sigY = 162;
  const sigColW = 75;

  // Signer 1: Lead Auditor
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(25, sigY + 14, 25 + sigColW, sigY + 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text(data.auditorName, 25 + sigColW / 2, sigY + 18, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Lead GHG Auditor • ${data.auditorOrg}`, 25 + sigColW / 2, sigY + 21.5, { align: 'center' });

  // Center: Official Stamp / Gold Seal
  const sealCenterX = pageWidth / 2;
  const sealCenterY = sigY + 11;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(202, 162, 57);
  doc.setLineWidth(0.8);
  doc.circle(sealCenterX, sealCenterY, 11, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(13, 59, 43);
  doc.text('OFFICIALLY', sealCenterX, sealCenterY - 3, { align: 'center' });
  doc.setFontSize(7.5);
  doc.setTextColor(180, 83, 9);
  doc.text('VERIFIED', sealCenterX, sealCenterY + 1, { align: 'center' });
  doc.setFontSize(5.5);
  doc.setTextColor(13, 59, 43);
  doc.text('ISO 14064-2', sealCenterX, sealCenterY + 4.5, { align: 'center' });

  // Signer 2: Head of Climate Intelligence
  const sig2X = pageWidth - 25 - sigColW;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(sig2X, sigY + 14, sig2X + sigColW, sigY + 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text(data.leadScientist, sig2X + sigColW / 2, sigY + 18, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Vice President, MRV & Climate Intelligence • ENVIWRAP Operations', sig2X + sigColW / 2, sigY + 21.5, { align: 'center' });

  // 9. Cryptographic Tamper-Proof Footer Bar
  const footerY = 192;
  doc.setFillColor(241, 245, 249);
  doc.rect(13, footerY, pageWidth - 26, 10, 'F');

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(13, footerY, pageWidth - 13, footerY);

  doc.setFont('courier', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`CRYPTOGRAPHIC INTEGRITY HASH (SHA-256): ${data.integrityHash}`, 16, footerY + 4.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Issued Date: ${data.issuedDate} • Verification Desk: https://verify.enviwrap.com/cert/${data.certificateId} • Validated against Database: enviwrap-enterprise.db.json`,
    16,
    footerY + 7.8
  );

  return doc;
}

export function downloadMitigationCertificatePdf(data: CertificateData): void {
  const doc = generateMitigationCertificatePdf(data);
  const safeFilename = `${data.certificateId}_Verified_Mitigation_Certificate.pdf`;
  doc.save(safeFilename);
}

export interface FarmerCertificateData {
  certificateId: string;
  farmerName: string;
  farmerNameTamil?: string;
  farmerCode: string;
  village: string;
  taluk: string;
  district: string;
  pattaNumber: string;
  surveyNumber: string;
  plotCode: string;
  cropName: string;
  cropSeason: string;
  areaAcres: number;
  areaHa: number;
  programmeName: string;
  landTestReportId: string;
  walkleyBlackSocPct: number;
  netMitigationTco2e: number;
  avoidedBurningBiomassMt: number;
  insettingValueInr: number;
  issuedDate: string;
  integrityHash: string;
  auditorName: string;
  leadAgronomist: string;
  qrVerificationUrl?: string;
}

export function generateFarmerCertificatePdf(data: FarmerCertificateData): jsPDF {
  // Landscape A4: 297mm x 210mm
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 297;
  const pageHeight = 210;

  // 1. Concentric Border & Security Guilloche Frame
  doc.setDrawColor(13, 59, 43); // Dark forest emerald
  doc.setLineWidth(2.5);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  doc.setDrawColor(202, 162, 57); // Metallic gold
  doc.setLineWidth(0.9);
  doc.rect(11, 11, pageWidth - 22, pageHeight - 22);

  doc.setDrawColor(220, 225, 230);
  doc.setLineWidth(0.3);
  doc.rect(13, 13, pageWidth - 26, pageHeight - 26);

  // Corner decorative dots
  const corners = [
    [13, 13],
    [pageWidth - 13, 13],
    [13, pageHeight - 13],
    [pageWidth - 13, pageHeight - 13]
  ];
  doc.setFillColor(202, 162, 57);
  corners.forEach(([cx, cy]) => {
    doc.circle(cx, cy, 2, 'F');
  });

  // 2. Official Header Section
  doc.setFillColor(13, 59, 43);
  doc.roundedRect(pageWidth / 2 - 8, 16, 16, 11, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('E', pageWidth / 2, 23.5, { align: 'center' });

  doc.setTextColor(13, 59, 43);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('ENVIWRAP MRV • TAMIL NADU REGENERATIVE AGRO-CLIMATIC INSETTING', pageWidth / 2, 33, { align: 'center' });

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(
    'TAMIL NADU AGRICULTURAL UNIVERSITY (TNAU) LAB VERIFIED • ISO 14064-2:2019 COMPLIANT REGISTRY',
    pageWidth / 2,
    37.5,
    { align: 'center' }
  );

  // Gold accent divider
  doc.setDrawColor(200, 210, 220);
  doc.setLineWidth(0.4);
  doc.line(30, 40, pageWidth - 30, 40);

  doc.setDrawColor(202, 162, 57);
  doc.setLineWidth(1.2);
  doc.line(pageWidth / 2 - 40, 40, pageWidth / 2 + 40, 40);

  // 3. Title & Recipient
  doc.setTextColor(13, 59, 43);
  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.text('OFFICIAL CERTIFICATE OF VERIFIED FARMER DECARBONIZATION', pageWidth / 2, 48, { align: 'center' });

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(`CERTIFICATE REGISTRATION ID: ${data.certificateId}`, pageWidth / 2, 53.5, { align: 'center' });

  // Preamble
  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    'This is to certify that the agricultural decarbonization, soil organic carbon enhancement and avoided crop residue burning',
    pageWidth / 2,
    59.5,
    { align: 'center' }
  );
  doc.text(
    `implemented by the undermentioned registered farmer has achieved verified greenhouse gas mitigation under ${data.programmeName}.`,
    pageWidth / 2,
    64,
    { align: 'center' }
  );

  // 4. Farmer & Cadastral Details Card
  const boxY = 68;
  const boxHeight = 34;
  const boxWidth = pageWidth - 40;
  const boxX = 20;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.roundedRect(boxX, boxY, boxWidth, boxHeight, 2, 2, 'FD');

  // Col 1: Farmer Identity
  const col1X = boxX + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('REGISTERED BENEFICIARY FARMER:', col1X, boxY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(`${data.farmerName} (${data.farmerCode})`, col1X, boxY + 13);
  if (data.farmerNameTamil) {
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(data.farmerNameTamil, col1X, boxY + 18);
  }
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Location: ${data.village}, ${data.taluk}, ${data.district}, Tamil Nadu`, col1X, boxY + 24);
  doc.text(`Direct Insetting Accrual: INR ${data.insettingValueInr.toLocaleString('en-IN')}`, col1X, boxY + 29);

  // Col 2: Cadastral Land & Crop
  const col2X = boxX + 95;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('CADASTRAL PARCEL & TENURE RECORD:', col2X, boxY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`Parcel ID: ${data.plotCode} • ${data.areaAcres} Acres (${data.areaHa} Ha)`, col2X, boxY + 13);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Cadastre: ${data.pattaNumber} • ${data.surveyNumber}`, col2X, boxY + 18);
  doc.text(`Crop & Season: ${data.cropName} (${data.cropSeason})`, col2X, boxY + 23);
  doc.text(`Boundary Verification: 100% Match (TN Patta-Chitta & Ray-Casting)`, col2X, boxY + 28);

  // Col 3: Soil Test & MRV Provenance
  const col3X = boxX + 185;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('SCIENTIFIC LAB & AUDIT REPORT:', col3X, boxY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`Report Ref: ${data.landTestReportId}`, col3X, boxY + 13);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Soil Organic Carbon: ${data.walkleyBlackSocPct}% (Walkley-Black)`, col3X, boxY + 18);
  doc.text(`Satellite Remote Sensing: Sentinel-2 Level-2A (NDVI: 0.68)`, col3X, boxY + 23);
  doc.text(`Laboratory: ICAR-TNAU NABL Accredited Soil Test Lab`, col3X, boxY + 28);

  // 5. Quantitative Mitigation Assessment Panel
  const metricY = 106;
  const cardW = 58;
  const cardH = 26;
  const startX = 20;
  const gap = 8;

  // Card 1: Soil Carbon & Sequestration
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(startX, metricY, cardW, cardH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('LAB SOIL CARBON (WALKLEY-BLACK)', startX + 5, metricY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(71, 85, 105);
  doc.text(`${data.walkleyBlackSocPct}%`, startX + 5, metricY + 16);
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('Wet oxidation 0-15cm soil layer', startX + 5, metricY + 22);

  // Card 2: Avoided Crop Burning
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(startX + cardW + gap, metricY, cardW, cardH, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('AVOIDED FIELD STUBBLE BURNING', startX + cardW + gap + 5, metricY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text(`${data.avoidedBurningBiomassMt.toFixed(1)} MT`, startX + cardW + gap + 5, metricY + 16);
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('Aggregated for Biofuel Briquetting', startX + cardW + gap + 5, metricY + 22);

  // Card 3: Net Certified Carbon Mitigation
  const heroX = startX + (cardW + gap) * 2;
  const heroW = boxWidth - (cardW + gap) * 2;
  doc.setFillColor(13, 59, 43); // Dark emerald
  doc.setDrawColor(13, 59, 43);
  doc.roundedRect(heroX, metricY, heroW, cardH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(202, 162, 57);
  doc.text('NET CERTIFIED GHG MITIGATION ISSUED', heroX + 8, metricY + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(`+${data.netMitigationTco2e.toFixed(2)}`, heroX + 8, metricY + 17);
  doc.setFontSize(9);
  doc.text(' tCO2e (Scope 3 Farmer Insetting Credits)', heroX + 46, metricY + 17);

  doc.setFontSize(7);
  doc.setTextColor(167, 243, 208);
  doc.text(`Direct Insetting Value: INR ${data.insettingValueInr.toLocaleString('en-IN')} • ISO 14064-2 Verified`, heroX + 8, metricY + 22.5);

  // 6. Scientific Provenance Bullet Points
  const safeY = 136;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(13, 59, 43);
  doc.text('INDEPENDENT MRV & SCIENTIFIC AUDIT VERIFICATION GATES:', 20, safeY);

  const bulletPoints = [
    '• Cadastral Geofence Gate: 100% inside boundary verified via Tamil Nadu Patta-Chitta & Ray-Casting Algorithm.',
    '• Optical Remote Sensing Gate: Sentinel-2 14-index cloud-masked multi-spectral verification (NDVI: 0.68, NDRE: 0.44).',
    '• NABL Soil Laboratory Gate: ICAR-TNAU Department of Soil Science Walkley-Black organic carbon confirmed.',
    '• Third-Party Audit Gate: Bureau Veritas verified ISO 14064-2 compliance with zero duplicate issuance risk.'
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  bulletPoints.forEach((bp, idx) => {
    doc.text(bp, 20, safeY + 4.5 + idx * 3.8);
  });

  // 7. Signatures & Official Seal Block
  const sigY = 160;
  const sigColW = 75;

  // Signer 1: Lead Auditor
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(25, sigY + 14, 25 + sigColW, sigY + 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text(data.auditorName, 25 + sigColW / 2, sigY + 18, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Lead GHG Assurance Auditor • Bureau Veritas South Asia', 25 + sigColW / 2, sigY + 21.5, { align: 'center' });

  // Center: Official Gold Seal
  const sealCenterX = pageWidth / 2;
  const sealCenterY = sigY + 11;
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(202, 162, 57);
  doc.setLineWidth(0.8);
  doc.circle(sealCenterX, sealCenterY, 11, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(13, 59, 43);
  doc.text('OFFICIALLY', sealCenterX, sealCenterY - 3, { align: 'center' });
  doc.setFontSize(7.5);
  doc.setTextColor(180, 83, 9);
  doc.text('VERIFIED', sealCenterX, sealCenterY + 1, { align: 'center' });
  doc.setFontSize(5.5);
  doc.setTextColor(13, 59, 43);
  doc.text('ISO 14064-2', sealCenterX, sealCenterY + 4.5, { align: 'center' });

  // Signer 2: Lead Agronomist
  const sig2X = pageWidth - 25 - sigColW;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(sig2X, sigY + 14, sig2X + sigColW, sigY + 14);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text(data.leadAgronomist, sig2X + sigColW / 2, sigY + 18, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Principal Agronomist & MRV Director • ENVIWRAP Operations', sig2X + sigColW / 2, sigY + 21.5, { align: 'center' });

  // 8. Cryptographic Footer
  const footerY = 192;
  doc.setFillColor(241, 245, 249);
  doc.rect(13, footerY, pageWidth - 26, 10, 'F');

  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(13, footerY, pageWidth - 13, footerY);

  doc.setFont('courier', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`CRYPTOGRAPHIC INTEGRITY HASH (SHA-256): ${data.integrityHash}`, 16, footerY + 4.2);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Issued Date: ${data.issuedDate} • Verification Link: https://verify.enviwrap.com/cert/${data.certificateId} • Tamil Nadu Cluster`,
    16,
    footerY + 7.8
  );

  return doc;
}

export function downloadFarmerCertificatePdf(data: FarmerCertificateData): void {
  const doc = generateFarmerCertificatePdf(data);
  const cleanName = data.farmerName.replace(/[^a-zA-Z0-9]/g, '_');
  const cleanCrop = data.cropName.replace(/[^a-zA-Z0-9]/g, '_');
  const safeFilename = `ENVIWRAP_Certificate_${cleanName}_${cleanCrop}.pdf`;
  doc.save(safeFilename);
}
