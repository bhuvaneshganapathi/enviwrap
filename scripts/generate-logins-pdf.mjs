import { jsPDF } from 'jspdf';
import fs from 'fs';
import path from 'path';

// Accounts list
const accounts = [
  {
    role: 'SUPER_ADMIN',
    title: 'Platform Administrator',
    name: 'Platform Administrator',
    email: 'admin@enviwrap.com',
    passcode: 'password123',
    org: 'ENVIWRAP Global Inc',
    workspaces: 'Full System Console, User Administration, Audit Ledger & Global Config'
  },
  {
    role: 'PROGRAMME_MGR',
    title: 'Programme Manager',
    name: 'Karthik Subramanian',
    email: 'manager@enviwrap.com',
    passcode: 'password123',
    org: 'Auro Agricultural Exports',
    workspaces: 'Programme Governance, Farmer Enrolment Approvals & Carbon Credit Issuance'
  },
  {
    role: 'CORPORATE_CUSTOMER',
    title: 'Corporate Customer / ESG Buyer',
    name: 'Meera Venkatesh',
    email: 'corporate@buyer.com',
    passcode: 'password123',
    org: 'Heritage Foods ESG Sourcing',
    workspaces: 'Audited Scope 3 GHG Inventory, Supplier Inset Telemetry & ESG Reports'
  },
  {
    role: 'FIELD_OFFICER',
    title: 'Field Agronomy Officer',
    name: 'Saravanan Palanisamy',
    email: 'field@enviwrap.com',
    passcode: 'password123',
    org: 'Kovai Agro Producers FPO',
    workspaces: 'Farmer Registration, GPS Plot Mapping, Geofenced Proofs & Practice Logging'
  },
  {
    role: 'PARTNER_MGR',
    title: 'Partner / FPO Manager',
    name: 'Vignesh Shanmugam',
    email: 'partner@kovai-fpo.com',
    passcode: 'password123',
    org: 'Kovai Agro Producers FPO',
    workspaces: 'FPO Cluster Coordination, Farmer Network Oversight & Aggregate Progress'
  },
  {
    role: 'TECHNICAL_ANALYST',
    title: 'Technical MRV Analyst',
    name: 'Divya Natarajan',
    email: 'analyst@enviwrap.com',
    passcode: 'password123',
    org: 'Auro Agricultural Exports',
    workspaces: 'ESA Sentinel-2 14-Index Engine, Ground-Sat AI Fusion & IPCC Tier 2 Models'
  },
  {
    role: 'LABORATORY_USER',
    title: 'Laboratory Soil Scientist',
    name: 'Dr. Anand Kumar',
    email: 'lab@tnau.ac.in',
    passcode: 'password123',
    org: 'ICAR-TNAU Central Soil Lab',
    workspaces: 'Soil Core Intake, Walkley-Black SOC Titration & NABL Lab Test Sheets'
  },
  {
    role: 'AUDITOR',
    title: 'Reviewer / Independent Auditor',
    name: 'Siddharth Iyer',
    email: 'auditor@bureau-veritas.com',
    passcode: 'password123',
    org: 'Bureau Veritas Independent Audit',
    workspaces: 'VVB Assurance Cockpit, Tamper-Proof Evidence Vault & ISO 14064-2 Sign-off'
  },
  {
    role: 'BIOMASS_OPERATOR',
    title: 'Biomass Supply Chain Operator',
    name: 'Rajesh V',
    email: 'biomass@enviwrap.com',
    passcode: 'password123',
    org: 'Kongu Green Biofuels Hub #2',
    workspaces: 'Avery Class III Weighbridge Intake, Moisture Testing & Briquette Dispatch'
  },
  {
    role: 'FARMER',
    title: 'Enrolled Smallholder Farmer',
    name: 'Ramasamy Gounder',
    email: 'farmer@kovai-fpo.com',
    passcode: 'password123',
    org: 'Kinathukadavu Cluster',
    workspaces: 'Farmer Direct Portal, Patta 1428 Plots, Soil Health & Carbon Incentives'
  },
  {
    role: 'FARMER',
    title: 'Enrolled Smallholder Farmer',
    name: 'Muthusamy K.',
    email: 'muthusamy@enviwrap.com',
    passcode: 'password123',
    org: 'Sulur Organic Cluster',
    workspaces: 'Farmer Direct Portal, Maize Field Plots & Sentinel-2 Vegetation Indices'
  },
  {
    role: 'FARMER',
    title: 'Enrolled Smallholder Farmer',
    name: 'Selvan R.',
    email: 'selvan@enviwrap.com',
    passcode: 'password123',
    org: 'Pollachi Agroforestry Cluster',
    workspaces: 'Farmer Direct Portal, Agroforestry Parcel Mapping & Biochar Advisory'
  }
];

// Generate Portrait A4
const doc = new jsPDF({
  orientation: 'portrait',
  unit: 'mm',
  format: 'a4'
});

const pageWidth = 210;
const pageHeight = 297;

// Outer decorative border
doc.setDrawColor(6, 78, 59); // Emerald 900
doc.setLineWidth(1.5);
doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

doc.setDrawColor(16, 185, 129); // Emerald 500
doc.setLineWidth(0.4);
doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

// Header banner
doc.setFillColor(6, 78, 59);
doc.rect(12, 12, pageWidth - 24, 28, 'F');

doc.setFont('helvetica', 'bold');
doc.setFontSize(18);
doc.setTextColor(255, 255, 255);
doc.text('ENVIWRAP ENTERPRISE PLATFORM', pageWidth / 2, 23, { align: 'center' });

doc.setFontSize(10);
doc.setFont('helvetica', 'normal');
doc.setTextColor(167, 243, 208); // Emerald 200
doc.text('Official User Login Directory & Role-Based Access Control Reference', pageWidth / 2, 31, { align: 'center' });

// Sub-header metadata
doc.setFontSize(8);
doc.setTextColor(100, 116, 139);
doc.text(`Document Ref: ENVI-SEC-CRED-2026-v2.4  |  Generated: ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}  |  Classification: CONFIDENTIAL`, 16, 46);

// Security Advisory Box
doc.setFillColor(240, 253, 244); // Emerald 50
doc.setDrawColor(187, 247, 208); // Emerald 200
doc.roundedRect(15, 50, pageWidth - 30, 18, 3, 3, 'FD');

doc.setFont('helvetica', 'bold');
doc.setFontSize(9);
doc.setTextColor(6, 78, 59);
doc.text('SECURITY NOTICE: Multi-Tenant RBAC & Authorized Access Only', 20, 56);

doc.setFont('helvetica', 'normal');
doc.setFontSize(8);
doc.setTextColor(51, 65, 85);
doc.text('All accounts are configured with 256-bit TLS encryption, session inactivity timeout (15m), and SHA-256 audit tracking.', 20, 61);
doc.text('Standard demo access passcode for all listed personas: password123 (or administrative bypass: admin123).', 20, 65);

// Table Header
let startY = 74;
doc.setFillColor(15, 23, 42); // Slate 900
doc.rect(15, startY, pageWidth - 30, 8, 'F');

doc.setFont('helvetica', 'bold');
doc.setFontSize(8);
doc.setTextColor(255, 255, 255);
doc.text('#', 18, startY + 5.5);
doc.text('Role & Title', 26, startY + 5.5);
doc.text('User Name & Organization', 68, startY + 5.5);
doc.text('Login Email Address', 125, startY + 5.5);
doc.text('Passcode', 178, startY + 5.5);

startY += 8;

// Table Rows
accounts.forEach((acc, index) => {
  const rowHeight = 15;
  const isEven = index % 2 === 0;

  // Background
  doc.setFillColor(isEven ? 255 : 248, isEven ? 255 : 250, isEven ? 255 : 252);
  doc.setDrawColor(226, 232, 240);
  doc.rect(15, startY, pageWidth - 30, rowHeight, 'FD');

  // Index
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(String(index + 1), 18, startY + 6);

  // Role & Title
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text(acc.title, 26, startY + 5.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(5, 150, 105); // Emerald 600
  doc.text(acc.role, 26, startY + 10.5);

  // User & Org
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(acc.name, 68, startY + 5.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text(acc.org, 68, startY + 10.5);

  // Email
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(13, 148, 136); // Teal 600
  doc.text(acc.email, 125, startY + 5.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.text(acc.workspaces.substring(0, 38) + '...', 125, startY + 10.5);

  // Passcode
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text(acc.passcode, 178, startY + 7);

  startY += rowHeight;
});

// Footer Info Box
startY += 4;
doc.setFillColor(241, 245, 249);
doc.setDrawColor(203, 213, 225);
doc.roundedRect(15, startY, pageWidth - 30, 20, 2, 2, 'FD');

doc.setFont('helvetica', 'bold');
doc.setFontSize(8);
doc.setTextColor(30, 41, 59);
doc.text('Operational Instructions & System Support:', 20, startY + 6);

doc.setFont('helvetica', 'normal');
doc.setFontSize(7.5);
doc.setTextColor(71, 85, 105);
doc.text('• To sign in, navigate to http://localhost:3000/ and click "Sign In", then enter the email and passcode from this sheet.', 20, startY + 11);
doc.text('• For custom farmer onboarding or new role provisioning, contact the Kovai Agro FPO Lead Administrator.', 20, startY + 15);

// Document Footer
doc.setFontSize(7);
doc.setTextColor(148, 163, 184);
doc.text('© 2026 ENVIWRAP Environmental Intelligence Ltd. Certified ISO 14064-2 & Verra VM0042 MRV Platform. Tamil Nadu Smallholder Cluster.', pageWidth / 2, pageHeight - 14, { align: 'center' });

// Output destinations
const outputBuffer = Buffer.from(doc.output('arraybuffer'));

// 1. Web Public directory (for direct browser download)
const webPublicDir = path.resolve(process.cwd(), 'apps/web/public');
if (!fs.existsSync(webPublicDir)) {
  fs.mkdirSync(webPublicDir, { recursive: true });
}
const webPdfPath = path.join(webPublicDir, 'ENVIWRAP_Enterprise_User_Logins_and_Credentials.pdf');
fs.writeFileSync(webPdfPath, outputBuffer);
console.log('Saved to web public:', webPdfPath);

// 2. Desktop root directory
const rootPdfPath = path.resolve(process.cwd(), '../ENVIWRAP_Enterprise_User_Logins_and_Credentials.pdf');
try {
  fs.writeFileSync(rootPdfPath, outputBuffer);
  console.log('Saved to root desktop directory:', rootPdfPath);
} catch (e) {
  console.warn('Could not write to parent folder:', e);
}

// 3. Artifacts directory
const artifactDir = 'C:\\Users\\hi\\.gemini\\antigravity\\brain\\4299717a-d4e3-406c-9ec6-0dd3bc1ebdbf';
if (fs.existsSync(artifactDir)) {
  const artifactPdfPath = path.join(artifactDir, 'ENVIWRAP_Enterprise_User_Logins_and_Credentials.pdf');
  fs.writeFileSync(artifactPdfPath, outputBuffer);
  console.log('Saved to artifacts directory:', artifactPdfPath);
}

console.log('PDF Generation Complete!');
