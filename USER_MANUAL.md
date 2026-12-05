# ENVIWRAP — Complete User Manual, Application Data Flow & Role Login Guide

Welcome to the official operating manual for **ENVIWRAP (Nature-Based Carbon Solutions & Digital MRV Platform)**. This guide covers how to navigate the public company experience, how data flows across the full-stack architecture, and what each of the **10 authorized user roles** needs to log in and accomplish inside the workspace.

---

## 1. Quick Start: How to Use the Website

### A. Public Website & Navigation Flow
1. **Company Home (`CompanyLandingPage`)**:
   - Opens by default for visitors (`http://localhost:3000` or your deployed Vercel URL).
   - Browse ENVIWRAP's mission, vision, core capabilities (**What We Do** & **Our Solutions**), interactive 5-stage **How We Create Impact** UN SDG explorer, **Major Achievements**, and **Let's Connect** inquiry desk (`enviwrap@gmail.com` / `+91 6369067740`).
   - Click **Enter Digital MRV Site** (or **Digital MRV Site** in the floating top header) to open the software platform showcase.
2. **Digital MRV Showcase (`HomePage`)**:
   - Inspect live operational KPIs, explore the 4 MRV pillars (**Patta-Chitta GIS**, **Sentinel-2 Satellite & SWIR**, **Laboratory Soil Carbon**, **Biomass & Biofuel Weighbridge**), and jump into dedicated Scope 3 or Biomass infographics.
   - Click **Launch Platform** or **Sign In** in the header to authenticate into a role workspace, or click **Enroll New Farmer** to open self-service onboarding.
3. **Self-Service Farmer Enrollment (`FarmerSignupPage`)**:
   - Available publicly via **Enroll Farmer** or inside the workspace for Field Officers, FPO Managers, Programme Managers, and Admins.
   - Fill out farmer identity, 10-digit mobile number, Patta & Survey numbers, parcel acreage/hectares, crop type, soil texture, irrigation source, and consent checkbox (`POST /api/farmers/signup`) to provision both a farmer parcel record and a Farmer Portal login immediately.

### B. Workspace Navigation (After Sign-In)
Once signed in, your workspace dynamically displays **only the navigation groups and tabs permitted for your role**:
- **Left Collapsible Sidebar**: Organized into **Core Workspace**, **MRV Engines & Lab**, **Assurance & Governance**, and **System** (for Admins).
- **Top Breadcrumb & Quick Search**: Press `Ctrl+K` (or click the center search bar) to search across farmers, plots, and biomass batches.
- **Role Shortcuts & Modals**: Every role dashboard includes one-click action buttons tailored to daily tasks (e.g., *Register SOC Sample*, *Onboard Farmer*, *Log Activity*, *Issue Scope 3 Certificate*).

---

## 2. Application Data Flow Architecture

ENVIWRAP separates **Public Discovery**, **JWT Authentication & RBAC Enforcement**, **Field-to-Lab MRV Intake**, and **Verified Scope 3 Certification** backed by persistent storage.

### System & Persistence Data Flow

```mermaid
flowchart TD
    Visitor["Public Visitor / Partner"] --> CompanyHome["Company Landing Page"]
    CompanyHome -->|"Enter Digital MRV Site"| MrvShowcase["Digital MRV Showcase & Infographics"]
    Visitor -->|"Enroll Farmer"| SignupAPI["POST /api/farmers/signup"]
    MrvShowcase -->|"Sign In"| LoginUI["Login Page (/api/auth/login)"]
    SignupAPI --> DBStore["DatabaseStore (JSON Relational Store)"]

    LoginUI -->|"Valid Credentials"| AuthAPI["Express Auth Router (JWT 7d Token)"]
    AuthAPI -->|"Client Session + Role"| AppShell["Authenticated Workspace Shell"]

    AppShell -->|"GET /reports/overview, /farmers, /plots, /soil-carbon, /biomass, /review"| ExpressAPI["Express Modular API (/api/*)"]
    ExpressAPI -->|"Read / Write + persist()"| DBStore

    DBStore -->|"Local Runtime"| LocalJson["database/enviwrap-enterprise.db.json"]
    DBStore -->|"Vercel Serverless"| TmpJson["/tmp/enviwrap-enterprise.db.json (Seeded Copy)"]

    AppShell -->|"Fallback if API offline"| LocalCache["Browser localStorage (Session, Token, Offline Cache)"]
```

### End-to-End MRV Lifecycle Data Flow

```mermaid
sequenceDiagram
    participant F as Field Officer / FPO / Farmer
    participant S as Satellite & Tech Analyst
    participant L as ICAR-TNAU Soil Lab
    participant A as Independent Auditor
    participant C as Corporate Buyer / Admin

    F->>ExpressAPI: 1. Enroll Farmer + Patta-Chitta GIS + Plot Polygon
    F->>ExpressAPI: 2. Log Season Practices + Upload Receipts/Photos (Compliance Registry)
    S->>ExpressAPI: 3. Run Geofence AI (Ray-Casting) + Sentinel-2 NDVI/NDMI/SWIR Scans
    L->>ExpressAPI: 4. Intake 0-30cm Soil Cores + Enter Walkley-Black Lab % SOC & Bulk Density
    S->>ExpressAPI: 5. Execute IPCC Tier 2 / Verra VM0042 Calculation Run (tCO2e delta)
    A->>ExpressAPI: 6. Inspect Evidence Queue & Cross-Check Telemetry -> Approve / Request Fix
    ExpressAPI-->>AuditLog: Record immutable AuditEvent + Calculation Seal
    C->>ExpressAPI: 7. View Audited Scope 3 Inventory & Export CSV / Gold-Seal PDF Certificates
```

> Every state-changing API operation writes audit entries via `db.logAuditEvent(...)` and flushes state to disk via `db.persist()`.

---

## 3. Authentication & Demo Credentials Overview

You can log in via **any full email address**, **registered email alias**, **short handle** (resolved via `ALIAS_MAP` / `HANDLE_MAP`), or registered **10-digit farmer mobile number** on the Sign In screen.

- **Default Password for Demo Accounts**: `password123` (or `admin123`)
- **Registered Self-Signup Farmers**: Use the password created during signup (or `password123` / `admin123` in local demo fallback).

| Role | Primary Email | Official Alias / Short Handle | Authorized Organization | Password |
| :--- | :--- | :--- | :--- | :--- |
| **Platform Administrator** (`SUPER_ADMIN`) | `admin@enviwrap.com` | `admin`, `surya` | ENVIWRAP Global Inc | `admin123` / `password123` |
| **Programme Manager** (`PROGRAMME_MGR`) | `manager@enviwrap.com` | `programme.mgr@enviwrap.com`, `manager`, `ananya`, `programme` | Auro Agricultural Exports | `password123` |
| **Corporate Customer** (`CORPORATE_CUSTOMER`) | `corporate@buyer.com` | `vikram@itclimited.com`, `corporate`, `vikram`, `buyer` | Heritage Foods ESG / ITC Agri | `password123` |
| **Field Officer** (`FIELD_OFFICER`) | `field@enviwrap.com` | `saravanan.field@enviwrap.com`, `field`, `saravanan`, `officer` | Kovai Agro Producers FPO | `password123` |
| **Partner / FPO Manager** (`PARTNER_MGR`) | `partner@kovai-fpo.com` | `karthik@kovaiagro.org`, `partner`, `karthik`, `fpo` | Kovai Agro Producers FPO | `password123` |
| **Technical Analyst** (`TECHNICAL_ANALYST`) | `analyst@enviwrap.com` | `priya.mrv@enviwrap.com`, `analyst`, `priya`, `mrv` | Auro Agricultural Exports | `password123` |
| **Laboratory User** (`LABORATORY_USER`) | `lab@tnau.ac.in` | `senthil.lab@tnau.ac.in`, `lab`, `senthil`, `soil` | ICAR-TNAU Central Soil Lab | `password123` |
| **Independent Auditor** (`AUDITOR`) | `auditor@bureau-veritas.com` | `ravichandran@bureauveritas.com`, `auditor`, `ravichandran`, `audit` | Bureau Veritas Independent Audit | `password123` |
| **Biomass Operator** (`BIOMASS_OPERATOR`) | `biomass@enviwrap.com` | `rajesh@kongubiofuels.com`, `biomass`, `rajesh`, `scales`, `weighbridge` | Kongu Green Biofuels Hub #2 | `password123` |
| **Farmer** (`FARMER`) | `farmer@kovai-fpo.com` | `farmer.annur@enviwrap.com`, `muthusamy@enviwrap.com`, `selvan@enviwrap.com`, `farmer`, `ramasamy`, `muthusamy`, `pollachi` | Kovai FPO Clusters | `password123` |

---

## 4. Detailed Role-by-Role User Login & Capabilities Guide

### 1. Platform Administrator (`SUPER_ADMIN` / `PLATFORM_ADMIN` / `ENVIWRAP_ADMIN`)
- **Who needs this login**: Platform founders, engineering leads, and system security administrators (`admin@enviwrap.com` / handle `admin`).
- **Why they log in**: To oversee the entire multi-tenant ecosystem, provision organizations and user accounts across all 10 roles, manage API/database status, and audit system-wide events.
- **What they can do (`FULL` access everywhere)**:
  - **Accessible Tabs (14 total)**: *Admin Console*, *Soil Carbon (SOC)*, *Scope 3 Carbon Desk*, *Biomass Supply Chain*, *Weighbridge Slips*, *Programmes & Orgs*, *Farmer & Field Ops*, *Farmer Signup & KYC*, *Compliance Registry*, *Technical & Satellite*, *Laboratory Workspace*, *Review & Approvals*, *Reports & Audit*, and *Administration*.
  - Create new users (`POST /api/users`), assign roles/tenants, inspect persistence health (`/api/database`), execute calculations, approve audits, and generate/export any report or certificate.

### 2. ENVIWRAP Programme Manager (`PROGRAMME_MGR`)
- **Who needs this login**: Internal programme leads managing corporate carbon portfolios and FPO delivery targets (`manager@enviwrap.com` / `programme.mgr@enviwrap.com`).
- **Why they log in**: To set up agricultural decarbonization programmes, coordinate field officers and partner FPOs, monitor real-time soil/practice targets, and give internal sign-off before external audit.
- **What they can do**:
  - **Accessible Tabs (12 total)**: *Programme Overview*, *Soil Carbon (SOC)*, *Scope 3 Carbon Desk*, *Biomass Supply Chain*, *Programme Setup*, *Participant Operations*, *Farmer Signup & KYC*, *Compliance Registry*, *Technical Outputs*, *Lab Results*, *Internal Approvals*, and *Authorised Reports*.
  - Configure climate interventions, onboard farmers, review/approve field evidence internally (`canReviewEvidence`, `canApproveReview`), trigger IPCC calculations, and publish verified reports (`canExportReports`). Cannot manage system user/admin settings (`canManageUsers: false`).

### 3. Corporate Customer (`CORPORATE_CUSTOMER` / `CORPORATE_USER`)
- **Who needs this login**: Enterprise sustainability teams, Scope 3 procurement leads, and ESG buyers (`corporate@buyer.com` / `vikram@itclimited.com`).
- **Why they log in**: To monitor verifiable Scope 3 GHG emission reductions across their enrolled agricultural supply chain, track seasonal comparisons, and download audit-ready certificates/disclosures.
- **What they can do (Read-only MRV + Report/Certificate Exports)**:
  - **Accessible Tabs (6 total)**: *Scope 3 Inventory*, *Soil Carbon (SOC)*, *Scope 3 Carbon Desk*, *Subscribed Programmes*, *Verified Evidence*, and *ESG Audit & Exports*.
  - View aggregate abatement KPIs, inspect verified parcel maps and soil trends, and download PDF Scope 3 certificates and CSV audit packages (`canExportReports: true`). Cannot edit farm records, alter calculations, or approve reviews.

### 4. Field Officer (`FIELD_OFFICER`)
- **Who needs this login**: On-ground village/cluster agronomists visiting smallholders (`field@enviwrap.com` / `saravanan.field@enviwrap.com`).
- **Why they log in**: To enroll farmers in the field, verify land tenure/consent, map farm parcel boundaries, register soil core collections, log seasonal practices, and upload geotagged evidence (even offline).
- **What they can do**:
  - **Accessible Tabs (4 total)**: *Field Officer Desk*, *Farmers, Plots & Tasks*, *New Farmer Signup*, and *Compliance Registry*.
  - Onboard farmers (`canOnboardFarmer`), create farm plots (`canCreatePlot`), log crop/soil practices (`canLogPractice`), register soil core intake IDs (`canRegisterSocSample`), log biogas readings (`canLogBiogas`), create biomass collection batches (`canCreateBiomassBatch`), and upload field photos/receipts (`canUploadEvidence`). Cannot modify lab results, run IPCC models, or self-approve reviews.

### 5. Partner / FPO Manager (`PARTNER_MGR` / `FPO_MANAGER` / `FIELD_MGR`)
- **Who needs this login**: Farmer Producer Organization directors coordinating village clusters and field staff (`partner@kovai-fpo.com` / `karthik@kovaiagro.org`).
- **Why they log in**: To supervise farmer enrollment across their FPO cluster, coordinate biomass aggregation, track CropSpy agro-climate advisories for growers, and export regional progress summaries.
- **What they can do**:
  - **Accessible Tabs (8 total)**: *Partner Dashboard*, *Soil Carbon (SOC)*, *Biomass Supply*, *Assigned Programmes*, *FPO Member Network*, *New Farmer Signup*, *Network Documents*, and *Progress Reports*.
  - Onboard cluster farmers and plots, upload compliance documents, monitor field completion rates, coordinate biomass batches, and export regional reports (`canExportReports: true`).

### 6. Technical Analyst (`TECHNICAL_ANALYST` / `MRV_ANALYST`)
- **Who needs this login**: Remote sensing specialists, GIS engineers, and carbon quantification modelers (`analyst@enviwrap.com` / `priya.mrv@enviwrap.com`).
- **Why they log in**: To inspect parcel GIS geometry and Patta-Chitta spatial locks, analyze Sentinel-2 NDVI/NDMI/SWIR bare-soil observations, run AI geofence checks, and compute net Scope 3 tCO2e reductions.
- **What they can do**:
  - **Accessible Tabs (7 total)**: *Technical Command*, *Soil Carbon (SOC)*, *Scope 3 Carbon Desk*, *Plot GIS & Satellite*, *Evidence Files*, *Technical Review*, and *Calculations & Reports*.
  - Execute IPCC Tier 2 / Verra VM0042 calculation runs (`canExecuteCalculation: true`), run technical reviews (`canReviewEvidence: true`), generate certificates, and inspect spectral telemetry (`satelliteAndTechnical: FULL`). Cannot issue final auditor sign-off (`canApproveReview: false`) or alter farmer identity records.

### 7. Laboratory User / Soil Specialist (`LABORATORY_USER` / `SOIL_SPECIALIST`)
- **Who needs this login**: Accredited laboratory chemists and soil testing scientists, e.g., at ICAR-TNAU (`lab@tnau.ac.in` / `senthil.lab@tnau.ac.in`).
- **Why they log in**: To receive physical 0–30 cm soil core samples from field officers, verify sample barcodes/depths, enter Walkley-Black or dry combustion `% SOC` and bulk density results, and attach NABL lab certificates.
- **What they can do**:
  - **Accessible Tabs (4 total)**: *Lab Intake Desk*, *Soil Carbon (SOC)*, *Soil Core Register*, and *Lab Certificates*.
  - Register soil samples (`canRegisterSocSample: true`), enter certified laboratory test results (`canSubmitLabResult: true`), upload lab PDF certificates (`canUploadEvidence: true`), and export lab summaries (`canExportReports: true`). Strictly isolated from corporate billing, biomass trucks, and field user admin.

### 8. Independent Reviewer / Auditor (`AUDITOR` / `REVIEWER`)
- **Who needs this login**: Third-party Validation & Verification Body (VVB) auditors such as Bureau Veritas (`auditor@bureau-veritas.com` / `ravichandran@bureauveritas.com`).
- **Why they log in**: To independently audit submitted field practices, receipts, geotagged photos, laboratory soil assays, and satellite consistency before certifying GHG reductions.
- **What they can do (Read-Only Data + Verification Approval Desk)**:
  - **Accessible Tabs (7 total)**: *Auditor Verification Desk*, *Soil Carbon (SOC)*, *Verified Carbon Desk*, *Review Queue*, *Audit Document Registry*, *Satellite Verification*, and *Audit Trail & Certificates*.
  - Inspect all programmes, plots, evidence SHA-256 hashes, satellite records, and lab results in read-only mode; record auditor findings, request corrections, or approve and seal verifications (`canReviewEvidence: true`, `canApproveReview: true`); and export immutable audit trail reports (`canExportReports: true`).

### 9. Biomass Supply Chain Operator (`BIOMASS_OPERATOR`)
- **Who needs this login**: Plant weighbridge managers and agricultural feedstock hub operators (`biomass@enviwrap.com` / `rajesh@kongubiofuels.com`).
- **Why they log in**: To log crop residue procurement at the weighbridge, record truck gross/tare weights, test feedstock moisture (<12%) and ash content, issue digital weighbridge slips, and track boiler coal displacement dispatches.
- **What they can do**:
  - **Accessible Tabs (4 total)**: *Weighbridge Desk*, *Biomass Batches & Scales*, *Weighbridge Slips*, and *Delivery Reports*.
  - Create biomass collection batches (`canCreateBiomassBatch: true`), dispatch shipments with digital delivery slips (`canDispatchBiomass: true`), upload weighbridge slips/test docs (`canUploadEvidence: true`), and export tonnage reconciliation reports (`canExportReports: true`).

### 10. Farmer — Self-Service Portal (`FARMER`)
- **Who needs this login**: Enrolled smallholder growers (`farmer@kovai-fpo.com`, `farmer.annur@enviwrap.com`, `muthusamy@enviwrap.com`, `selvan@enviwrap.com`, or newly registered self-signup growers).
- **Why they log in**: To view their registered land cadastre (Patta & Survey details), crop seasons, soil health readings, declared regenerative practices, verification progress, and carbon/biomass payout status.
- **What they can do**:
  - **Accessible Tabs (3 total)**: *Farmer Portal*, *My Farm & Plots*, and *My Documents*.
  - Inspect personal farm boundaries and telemetry, declare seasonal agricultural practices (`canLogPractice: true`), respond to auditor clarification requests by uploading supporting photos/receipts (`canUploadEvidence: true`), and track credit acknowledgements.
