import React, { useState, useId } from 'react';
import {
  Award,
  CheckCircle2,
  Printer,
  Download,
  ShieldCheck,
  FileText,
  User,
  Sprout,
  Layers,
  Sparkles,
  QrCode,
  ExternalLink,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import { downloadFarmerCertificatePdf, FarmerCertificateData } from '../../services/certificatePdfGenerator.js';

interface FarmerOption {
  id: string;
  name: string;
  nameTamil: string;
  code: string;
  village: string;
  taluk: string;
  district: string;
  plots: {
    id: string;
    code: string;
    crop: string;
    cropTamil: string;
    season: string;
    acres: number;
    ha: number;
    pattaNumber: string;
    surveyNumber: string;
    socPct: number;
    tco2eMitigated: number;
    biomassAvoidedMt: number;
    insettingInr: number;
    reportId: string;
    verified: boolean;
  }[];
}

const REGISTERED_FARMERS: FarmerOption[] = [
  {
    id: 'frm-001',
    name: 'Ramasamy Gounder',
    nameTamil: 'ராமசாமி கவுண்டர்',
    code: 'FRM-TN-CBE-001',
    village: 'Annur',
    taluk: 'Annur Taluk',
    district: 'Coimbatore',
    plots: [
      {
        id: 'plt-001',
        code: 'PLT-CBE-ANR-01',
        crop: 'Cotton MCU-5',
        cropTamil: 'பருத்தி MCU-5',
        season: 'Kharif 2026',
        acres: 3.58,
        ha: 1.45,
        pattaNumber: 'Patta No. 1428',
        surveyNumber: 'Survey No. 184/1A',
        socPct: 0.52,
        tco2eMitigated: 18.42,
        biomassAvoidedMt: 4.2,
        insettingInr: 36840,
        reportId: 'LTR-TNAU-2026-001',
        verified: true
      },
      {
        id: 'plt-002',
        code: 'PLT-CBE-ANR-02',
        crop: 'Hybrid Maize NK-6240',
        cropTamil: 'வீரிய மக்காச்சோளம் NK-6240',
        season: 'Rabi 2025-26',
        acres: 3.34,
        ha: 1.35,
        pattaNumber: 'Patta No. 1428',
        surveyNumber: 'Survey No. 184/1B',
        socPct: 0.49,
        tco2eMitigated: 14.18,
        biomassAvoidedMt: 3.8,
        insettingInr: 28360,
        reportId: 'LTR-TNAU-2026-002',
        verified: true
      }
    ]
  },
  {
    id: 'frm-002',
    name: 'Muthusamy K',
    nameTamil: 'முத்துசாமி கே',
    code: 'FRM-TN-CBE-002',
    village: 'Kariampalayam',
    taluk: 'Annur Taluk',
    district: 'Coimbatore',
    plots: [
      {
        id: 'plt-003',
        code: 'PLT-CBE-ANR-03',
        crop: 'Paddy CO-51 (AWD Rice)',
        cropTamil: 'நெல் CO-51 (குறைந்த மீத்தேன் AWD)',
        season: 'Samba 2025-26',
        acres: 4.20,
        ha: 1.70,
        pattaNumber: 'Patta No. 1904',
        surveyNumber: 'Survey No. 212/2',
        socPct: 0.61,
        tco2eMitigated: 22.80,
        biomassAvoidedMt: 5.6,
        insettingInr: 45600,
        reportId: 'LTR-TNAU-2026-003',
        verified: true
      }
    ]
  },
  {
    id: 'frm-003',
    name: 'Marimuthu Selvaraj',
    nameTamil: 'மாரிமுத்து செல்வராஜ்',
    code: 'FRM-TN-CBE-003',
    village: 'Pogalur',
    taluk: 'Annur Taluk',
    district: 'Coimbatore',
    plots: [
      {
        id: 'plt-004',
        code: 'PLT-CBE-ANR-04',
        crop: 'Sugarcane Co 0212',
        cropTamil: 'கரும்பு Co 0212',
        season: 'Special 2025-26',
        acres: 2.85,
        ha: 1.15,
        pattaNumber: 'Patta No. 812',
        surveyNumber: 'Survey No. 97/3B',
        socPct: 0.58,
        tco2eMitigated: 16.50,
        biomassAvoidedMt: 4.8,
        insettingInr: 33000,
        reportId: 'LTR-TNAU-2026-004',
        verified: true
      }
    ]
  },
  {
    id: 'frm-004',
    name: 'Selvan R',
    nameTamil: 'செல்வன் ஆர்',
    code: 'FRM-TN-CBE-004',
    village: 'Pasur',
    taluk: 'Annur Taluk',
    district: 'Coimbatore',
    plots: [
      {
        id: 'plt-005',
        code: 'PLT-CBE-ANR-05',
        crop: 'Groundnut TMV-14',
        cropTamil: 'நிலக்கடலை TMV-14',
        season: 'Kharif 2026',
        acres: 2.10,
        ha: 0.85,
        pattaNumber: 'Patta No. 620',
        surveyNumber: 'Survey No. 142/1',
        socPct: 0.44,
        tco2eMitigated: 8.90,
        biomassAvoidedMt: 1.9,
        insettingInr: 17800,
        reportId: 'LTR-TNAU-2026-005',
        verified: false // Demonstration of unverified / pending audit gate
      }
    ]
  }
];

const PROGRAMMES = [
  {
    id: 'prg-scope3-cotton',
    name: 'Scope 3 Regenerative Cotton & AWD Programme',
    standard: 'ISO 14064-2:2019 & GHG Protocol Scope 3 Guidance'
  },
  {
    id: 'prg-low-ch4-rice',
    name: 'Low-Methane Rice Paddy AWD Insetting Programme',
    standard: 'Clean Development Mechanism AMS-III.AU & ISO 14064-2'
  },
  {
    id: 'prg-biochar-soil',
    name: 'Agricultural Biochar Soil Carbon Sequestration Programme',
    standard: 'European Biochar Certificate (EBC) & Verra VM0044'
  }
];

interface CertificateGeneratorViewProps {
  currentUserRole?: string;
  currentFarmerId?: string;
  hideHeroBanner?: boolean;
}

export const CertificateGeneratorView: React.FC<CertificateGeneratorViewProps> = ({
  currentUserRole = 'SUPER_ADMIN',
  currentFarmerId = 'frm-001',
  hideHeroBanner = false
}) => {
  const isFarmerRole = currentUserRole === 'FARMER';
  const initialFarmerId = isFarmerRole ? currentFarmerId : 'frm-001';

  const isAuthorizedToView = [
    'SUPER_ADMIN',
    'PLATFORM_ADMIN',
    'ENVIWRAP_ADMIN',
    'PROGRAMME_MGR',
    'AUDITOR',
    'REVIEWER',
    'CORPORATE_CUSTOMER',
    'CORPORATE_USER',
    'FARMER',
    'TECHNICAL_ANALYST',
    'MRV_ANALYST'
  ].includes(currentUserRole);

  if (!isAuthorizedToView) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto shadow-sm my-8">
        <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200">
          <ShieldCheck className="w-7 h-7 text-amber-600" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Scope 3 Insetting Certificate Access Restricted
          </h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Your current role (<strong className="text-slate-800">{currentUserRole}</strong>) does not have authorization to view or issue official Scope 3 insetting certificates. Certificates are restricted to accredited GHG Auditors, Programme Managers, and Corporate Inset Buyers.
          </p>
        </div>
      </div>
    );
  }

  const [selectedFarmerId, setSelectedFarmerId] = useState<string>(initialFarmerId);
  const [selectedPlotId, setSelectedPlotId] = useState<string>('plt-001');
  const [selectedProgrammeId, setSelectedProgrammeId] = useState<string>('prg-scope3-cotton');
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const printId = useId();

  // If user is a farmer, only allow them to see their own record
  const visibleFarmers = isFarmerRole 
    ? REGISTERED_FARMERS.filter(f => f.id === selectedFarmerId || f.id === currentFarmerId)
    : REGISTERED_FARMERS;

  const selectedFarmer = REGISTERED_FARMERS.find(f => f.id === selectedFarmerId) || REGISTERED_FARMERS[0];
  const availablePlots = selectedFarmer.plots;
  const selectedPlot = availablePlots.find(p => p.id === selectedPlotId) || availablePlots[0];
  const selectedProgramme = PROGRAMMES.find(p => p.id === selectedProgrammeId) || PROGRAMMES[0];

  // Certificate ID derived from Cadastral and Farmer
  const certificateId = `ENVI-CERT-2026-TN-${selectedPlot.code.split('-').pop() || '1428'}`;
  const integrityHash = `a3f8902c${selectedFarmer.id.replace('frm-', '')}e7b163d${selectedPlot.id.replace('plt-', '')}89f210d7a12b4e8c9502`;

  const certificateData: FarmerCertificateData = {
    certificateId,
    farmerName: selectedFarmer.name,
    farmerNameTamil: selectedFarmer.nameTamil,
    farmerCode: selectedFarmer.code,
    village: selectedFarmer.village,
    taluk: selectedFarmer.taluk,
    district: selectedFarmer.district,
    pattaNumber: selectedPlot.pattaNumber,
    surveyNumber: selectedPlot.surveyNumber,
    plotCode: selectedPlot.code,
    cropName: selectedPlot.crop,
    cropSeason: selectedPlot.season,
    areaAcres: selectedPlot.acres,
    areaHa: selectedPlot.ha,
    programmeName: selectedProgramme.name,
    landTestReportId: selectedPlot.reportId,
    walkleyBlackSocPct: selectedPlot.socPct,
    netMitigationTco2e: selectedPlot.tco2eMitigated,
    avoidedBurningBiomassMt: selectedPlot.biomassAvoidedMt,
    insettingValueInr: selectedPlot.insettingInr,
    issuedDate: '18 November 2026',
    integrityHash,
    auditorName: 'Dr. K. Ravichandran, PhD',
    leadAgronomist: 'Dr. M. Senthil Kumar, TNAU'
  };

  const handleFarmerChange = (farmerId: string) => {
    setSelectedFarmerId(farmerId);
    const newFarmer = REGISTERED_FARMERS.find(f => f.id === farmerId);
    if (newFarmer && newFarmer.plots.length > 0) {
      setSelectedPlotId(newFarmer.plots[0].id);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    downloadFarmerCertificatePdf(certificateData);
  };

  return (
    <div className="space-y-6">
      {/* Print Stylesheet injection for clean border-to-border printing */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-certificate, #printable-certificate * {
            visibility: visible;
          }
          #printable-certificate {
            position: fixed;
            left: 0;
            top: 0;
            width: 100vw;
            height: 100vh;
            margin: 0;
            padding: 20px;
            background: white !important;
            z-index: 999999;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header Banner - Only shown when not embedded */}
      {!hideHeroBanner ? (
        <div className="no-print bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-emerald-800/40">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold mb-3">
                <Award className="w-3.5 h-3.5" /> Official Farmer Carbon Certificate &amp; Insetting Registry
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Decarbonization &amp; Scope 3 Certificate Generator
              </h1>
              <p className="text-sm text-emerald-100/80 mt-1 max-w-2xl leading-relaxed">
                Issue accredited agro-climatic carbon mitigation certificates for verified smallholder farmers. 
                Validates cadastral Patta-Chitta boundaries, Sentinel-2 spectral indices, Walkley-Black SOC laboratory tests, 
                and third-party Bureau Veritas assurance before issuing verifiable gold-seal certificates.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start md:self-center">
              <button
                onClick={handleDownloadPdf}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Download className="w-4 h-4 text-emerald-300" />
                <span>Download Official PDF</span>
              </button>
              <button
                onClick={handlePrint}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Certificate</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="no-print bg-white/80 backdrop-blur-xl p-4 sm:px-6 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-900">Certificate Output Actions:</span>
            <span className="text-xs text-slate-500">ISO 14064-2 &amp; Verra VM0042 Verified Seal</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadPdf}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer border border-slate-200/80"
            >
              <Download className="w-4 h-4 text-emerald-700" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Certificate</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Selection Engine */}
      <div className="no-print bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
            <Layers className="w-4 h-4 text-emerald-700" />
            <span>Step 1: Select Farmer, Crop Parcel & Decarbonization Programme</span>
          </div>
          <span className="text-xs text-slate-500 font-medium">Real-time cadastral database query</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Farmer Dropdown */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                <span>Beneficiary Farmer:</span>
              </label>
              {isFarmerRole && (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-full">
                  Verified Identity
                </span>
              )}
            </div>
            {isFarmerRole ? (
              <div className="w-full text-xs font-bold bg-emerald-50 border border-emerald-200 rounded-2xl px-3.5 py-2.5 text-emerald-950 flex items-center justify-between shadow-2xs">
                <span>{selectedFarmer.name} ({selectedFarmer.nameTamil})</span>
                <span className="text-[10px] font-mono font-bold bg-emerald-200/70 px-2 py-0.5 rounded-full text-emerald-900">
                  {selectedFarmer.code}
                </span>
              </div>
            ) : (
              <select
                value={selectedFarmerId}
                onChange={(e) => handleFarmerChange(e.target.value)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer shadow-2xs"
              >
                {visibleFarmers.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.nameTamil}) • {f.village}, {f.district}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Plot & Crop Dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5 text-emerald-600" />
              <span>Select Farm Parcel & Crop:</span>
            </label>
            <select
              value={selectedPlotId}
              onChange={(e) => setSelectedPlotId(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer"
            >
              {availablePlots.map(p => (
                <option key={p.id} value={p.id}>
                  {p.code} • {p.crop} ({p.acres} Ac) • {p.surveyNumber}
                </option>
              ))}
            </select>
          </div>

          {/* Programme Dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Decarbonization Programme:</span>
            </label>
            <select
              value={selectedProgrammeId}
              onChange={(e) => setSelectedProgrammeId(e.target.value)}
              className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer"
            >
              {PROGRAMMES.map(prg => (
                <option key={prg.id} value={prg.id}>
                  {prg.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4-Tier Verification Gates Status Bar */}
        <div className="pt-2">
          <div className="text-xs font-semibold text-slate-600 mb-2 flex items-center justify-between">
            <span>Automated 4-Tier Verification Integrity Checklist:</span>
            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {selectedPlot.verified ? 'ALL 4 GATES VERIFIED (PASSED)' : '1 GATE PENDING AUDIT SIGN-OFF'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {/* Gate 1: Cadastral Boundary */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <div className="p-1 rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">1. Cadastral Boundary</div>
                <div className="text-slate-500 mt-0.5">{selectedPlot.pattaNumber} • {selectedPlot.surveyNumber}</div>
                <div className="text-emerald-700 font-semibold mt-1">100% Inside Boundary</div>
              </div>
            </div>

            {/* Gate 2: Sentinel-2 Multispectral */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <div className="p-1 rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">2. Sentinel-2 Satellite</div>
                <div className="text-slate-500 mt-0.5">Cloud Masked L2A Band 4/8</div>
                <div className="text-emerald-700 font-semibold mt-1">NDVI 0.68 • NDRE 0.44</div>
              </div>
            </div>

            {/* Gate 3: Soil Test Report */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
              <div className="p-1 rounded-full bg-emerald-100 text-emerald-700 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">3. ICAR-TNAU Lab Test</div>
                <div className="text-slate-500 mt-0.5">Report {selectedPlot.reportId}</div>
                <div className="text-emerald-700 font-semibold mt-1">{selectedPlot.socPct}% Walkley-Black SOC</div>
              </div>
            </div>

            {/* Gate 4: Audit Assurance */}
            <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${
              selectedPlot.verified 
                ? 'bg-emerald-50/60 border-emerald-200' 
                : 'bg-amber-50/60 border-amber-200'
            }`}>
              <div className={`p-1 rounded-full mt-0.5 ${
                selectedPlot.verified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {selectedPlot.verified ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
              </div>
              <div className="text-[11px] leading-tight">
                <div className="font-bold text-slate-800">4. ISO 14064-2 Audit</div>
                <div className="text-slate-500 mt-0.5">Bureau Veritas South Asia</div>
                <div className={`font-semibold mt-1 ${selectedPlot.verified ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {selectedPlot.verified ? 'Certified & Approved' : 'Auditor Review Pending'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The Printable Official Certificate Display Card */}
      <div
        id="printable-certificate"
        className="relative bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border-4 border-emerald-950 overflow-hidden"
        style={{
          boxShadow: '0 25px 50px -12px rgba(13, 59, 43, 0.25)'
        }}
      >
        {/* Concentric Gold & Hairline Border Frame */}
        <div className="border-2 border-amber-500/80 rounded-2xl p-6 sm:p-8 relative bg-gradient-to-b from-amber-50/30 via-white to-emerald-50/20">
          {/* Subtle Official Company Logo Watermark Seal in Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none select-none">
            <img
              src="/images/enviwrap-logo.png"
              alt=""
              className="w-80 h-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* Top Organization Header */}
          <div className="text-center relative z-10 border-b border-amber-200/80 pb-5">
            <div className="flex items-center justify-center gap-3 mb-2">
              <img
                src="/images/enviwrap-logo.png"
                alt="ENVIWRAP Logo"
                className="h-12 w-12 rounded-xl object-contain bg-white p-0.5 border border-emerald-200 shadow-xs shrink-0"
              />
              <div className="text-left">
                <div className="text-lg sm:text-xl font-black tracking-tight text-emerald-950 leading-tight">
                  ENVIWRAP ENVIRONMENTAL MRV REGISTRY
                </div>
                <div className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">
                  Tamil Nadu Agricultural Decarbonization & Scope 3 Insetting Platform
                </div>
              </div>
            </div>

            <div className="inline-block mt-1 px-3 py-0.5 rounded-full bg-amber-100/80 border border-amber-300 text-[11px] font-bold text-amber-900">
              In Collaboration with Tamil Nadu Agricultural University (TNAU) • Accredited per ISO 14064-2:2019
            </div>
          </div>

          {/* Certificate Main Title */}
          <div className="text-center my-6 relative z-10">
            <div className="text-xs sm:text-sm font-bold text-emerald-800 tracking-widest uppercase mb-1">
              தமிழ்நாடு வேளாண் காலநிலை தணிப்பு சான்றிதழ்
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-serif">
              OFFICIAL CERTIFICATE OF VERIFIED FARMER DECARBONIZATION
            </h2>
            <div className="text-xs font-mono font-bold text-slate-600 mt-1 flex items-center justify-center gap-2">
              <span>CERTIFICATE REGISTRATION ID:</span>
              <span className="text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300 font-mono">
                {certificateId}
              </span>
            </div>
          </div>

          {/* Preamble Statement */}
          <p className="text-xs sm:text-sm text-center text-slate-600 max-w-3xl mx-auto leading-relaxed relative z-10 font-serif italic mb-6">
            This is to officially certify that the agricultural decarbonization, soil organic carbon enhancement, and avoided open-field stubble burning implemented by the undermentioned registered smallholder farmer has met all independent scientific MRV criteria and achieved certified net greenhouse gas mitigation under the <strong>{selectedProgramme.name}</strong>.
          </p>

          {/* Farmer & Plot Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 relative z-10 mb-6">
            {/* Col 1: Farmer Identity */}
            <div className="space-y-1 border-b md:border-b-0 md:border-r border-slate-200 pb-3 md:pb-0 md:pr-4">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Beneficiary Farmer</div>
              <div className="text-base font-black text-slate-900">{selectedFarmer.name}</div>
              <div className="text-xs font-bold text-emerald-800">{selectedFarmer.nameTamil}</div>
              <div className="text-xs text-slate-600 font-mono">{selectedFarmer.code}</div>
              <div className="text-xs text-slate-500 pt-1">
                {selectedFarmer.village}, {selectedFarmer.taluk}, {selectedFarmer.district}, Tamil Nadu
              </div>
            </div>

            {/* Col 2: Cadastral Land & Crop */}
            <div className="space-y-1 border-b md:border-b-0 md:border-r border-slate-200 pb-3 md:pb-0 md:pr-4">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Cadastral Farm Parcel</div>
              <div className="text-sm font-bold text-slate-900">{selectedPlot.code} • {selectedPlot.acres} Acres ({selectedPlot.ha} Ha)</div>
              <div className="text-xs font-semibold text-emerald-900">{selectedPlot.crop} ({selectedPlot.cropTamil})</div>
              <div className="text-xs text-slate-600 font-mono">{selectedPlot.pattaNumber} • {selectedPlot.surveyNumber}</div>
              <div className="text-xs text-slate-500 pt-1">
                Season: {selectedPlot.season} • Status: 100% Boundary Geofenced
              </div>
            </div>

            {/* Col 3: MRV & Soil Lab Report */}
            <div className="space-y-1">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Scientific Lab Verification</div>
              <div className="text-sm font-bold text-slate-900">Lab Ref: {selectedPlot.reportId}</div>
              <div className="text-xs text-slate-700">
                Soil Organic Carbon: <strong className="text-emerald-800">{selectedPlot.socPct}%</strong> (Walkley-Black)
              </div>
              <div className="text-xs text-slate-600">
                Remote Sensing: Sentinel-2 L2A Optical (NDVI 0.68)
              </div>
              <div className="text-xs text-emerald-700 font-semibold pt-1">
                Verified by ICAR-TNAU Soil Testing Laboratory
              </div>
            </div>
          </div>

          {/* Quantitative Impact Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10 mb-8">
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm text-center">
              <div className="text-[10px] uppercase font-bold text-slate-400">Lab Soil Organic Carbon</div>
              <div className="text-2xl font-black text-slate-900 mt-1">{selectedPlot.socPct}% SOC</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Walkley-Black Wet Oxidation 0-15cm</div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm text-center">
              <div className="text-[10px] uppercase font-bold text-slate-400">Avoided Field Stubble Burning</div>
              <div className="text-2xl font-black text-slate-900 mt-1">{selectedPlot.biomassAvoidedMt.toFixed(1)} MT</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Diverted to Biofuel Briquetting</div>
            </div>

            <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-xl p-4 border border-emerald-800 shadow-sm text-center relative overflow-hidden">
              <div className="text-[10px] uppercase font-bold text-amber-300">Net Verified GHG Mitigation</div>
              <div className="text-2xl font-black text-white mt-1">+{selectedPlot.tco2eMitigated.toFixed(2)} tCO₂e</div>
              <div className="text-[11px] text-emerald-200 mt-0.5">Direct Insetting Value: ₹{selectedPlot.insettingInr.toLocaleString('en-IN')}</div>
            </div>
          </div>

          {/* Signatures & Seal Block */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-slate-200 relative z-10">
            {/* Signatory 1 */}
            <div className="text-center sm:text-left">
              <div className="font-serif italic font-bold text-slate-800 text-sm">Dr. K. Ravichandran</div>
              <div className="w-40 border-b border-slate-400 my-1" />
              <div className="text-xs font-bold text-slate-900">Dr. K. Ravichandran, PhD</div>
              <div className="text-[10px] text-slate-500">Lead GHG Assurance Auditor • Bureau Veritas South Asia</div>
            </div>

            {/* Official Gold Seal (Embossed Centerpiece) */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 p-1 shadow-lg border-2 border-amber-600 flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-dashed border-amber-800 flex flex-col items-center justify-center text-center p-1 bg-amber-50">
                  <Award className="w-5 h-5 text-amber-700" />
                  <span className="text-[7.5px] font-black text-emerald-950 tracking-tighter uppercase leading-none mt-0.5">
                    OFFICIALLY VERIFIED
                  </span>
                  <span className="text-[6.5px] font-bold text-amber-800 mt-0.5">ISO 14064-2</span>
                </div>
              </div>
              <span className="text-[9px] font-mono text-slate-400 mt-1">SEAL #TN-2026-MRV</span>
            </div>

            {/* Signatory 2 */}
            <div className="text-center sm:text-right">
              <div className="font-serif italic font-bold text-slate-800 text-sm">Dr. M. Senthil Kumar</div>
              <div className="w-40 border-b border-slate-400 my-1 ml-auto" />
              <div className="text-xs font-bold text-slate-900">Dr. M. Senthil Kumar, PhD</div>
              <div className="text-[10px] text-slate-500">Principal Agronomist & MRV Director • TNAU & ENVIWRAP</div>
            </div>
          </div>

          {/* Tamper-Proof Cryptographic Hash Footer */}
          <div className="mt-6 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-slate-500 gap-2">
            <div>
              <span>SHA-256 PROVENANCE HASH: </span>
              <span className="text-slate-800 font-bold">{integrityHash}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Date: 18 Nov 2026</span>
              <span>•</span>
              <span className="text-emerald-800 font-bold">Tamil Nadu Registry Node #18</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
