import React, { useState } from 'react';
import { BrandWatermark } from './ui/BrandWatermark.js';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Check,
  ShieldCheck,
  Satellite,
  Building2,
  TestTube,
  Scale,
  Activity,
  Layers,
  MapPin,
  Clock,
  Database,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Droplets,
  Award,
  Zap,
  Info,
  Sliders,
  Cpu
} from 'lucide-react';

export interface FeatureDetailViewProps {
  featureId: string;
  onBack: () => void;
  onNavigateToLogin: () => void;
  onSelectFeature?: (id: string) => void;
}

export const FeatureDetailView: React.FC<FeatureDetailViewProps> = ({
  featureId,
  onBack,
  onNavigateToLogin,
  onSelectFeature
}) => {
  // Simulator states for interactive sandboxes
  const [pattaSimSurvey, setPattaSimSurvey] = useState<'184/1A' | '184/1B' | '192/2'>('184/1A');
  const [activeSpectralIndex, setActiveSpectralIndex] = useState<'NDVI' | 'NDMI' | 'NDRE' | 'SAVI' | 'CWSI'>('NDVI');
  const [labSocSlider, setLabSocSlider] = useState<number>(0.52);

  // Content for the 4 Main Features
  const featuresData: Record<string, any> = {
    'patta-chitta-gis': {
      id: 'patta-chitta-gis',
      title: 'Tamil Nadu Patta-Chitta & Cadastral GIS Integration',
      category: 'Land Cadastre & Geofence',
      badge: 'TN Land Administration e-Services',
      subtitle: 'Sub-Meter Field Polygon Mapping, FMB Collabland Survey & Automated Boundary Resolution',
      image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80',
      icon: Building2,
      accentColor: 'emerald',
      targetRoles: ['Field Officer', 'Farmer', 'MRV Analyst', 'Independent Auditor'],
      apiEndpoint: 'POST /api/patta-chitta/lookup & /api/patta-chitta/import-plot',
      standards: ['Tamil Nadu Collabland FMB GIS', 'WGS84 EPSG:4326', 'PostGIS GiST Geometry Indexing'],
      overview:
        'Smallholder carbon MRV projects frequently fail due to disputed or inaccurate land boundaries. ENVIWRAP directly integrates with Tamil Nadu Government Land Administration (Patta-Chitta & FMB) across all 38 districts—including Coimbatore, Tiruppur, Erode, and Thanjavur. By entering the Patta Number, Taluk, Revenue Village, and Survey Number, the platform automatically resolves official government cadastral boundaries into PostGIS polygon geometries, ensuring zero land overlap and cryptographic audit readiness.',
      keyCapabilities: [
        'Covers all 38 Revenue Districts and over 17,000 Revenue Villages across Tamil Nadu.',
        'Extracts Field Measurement Book (FMB) survey subdivision boundaries (e.g., SF 184/1A in Annur Taluk).',
        'Transforms revenue survey coordinates into sub-meter WGS84 PostGIS polygons with Ray-Casting PIP validation.',
        'Prevents fraudulent duplicate parcel enrollment across multiple carbon credit registries.',
        'Generates legally compliant land title verification dossiers with Pattadhar Tamil & English transliteration.'
      ],
      methodology: [
        {
          step: 'Cadastral Boundary Resolution',
          detail: 'Validates District, Taluk, and Revenue Village land classification against official government registries.'
        },
        {
          step: 'Survey & Sub-Division Verification',
          detail: 'Links digital FMB boundary nodes and Patta ownership credentials (e.g. Patta #1428) to the enterprise parcel ledger.'
        },
        {
          step: 'Geofenced Overlap Protection',
          detail: 'Enforces sub-meter WGS84 spatial boundary integrity to prevent duplicate enrollment across carbon registries.'
        },
        {
          step: 'Continuous Satellite Alignment',
          detail: 'Automatically centers 10m multi-spectral satellite telemetry over every verified parcel polygon.'
        }
      ]
    },

    'satellite-remote-sensing': {
      id: 'satellite-remote-sensing',
      title: 'Satellite Remote Sensing 14-Indices Engine',
      category: 'Spaceborne Radiometry',
      badge: 'ESA Sentinel-2 10m Multispectral',
      subtitle: 'Continuous Multi-Spectral Intelligence for Canopy Vigor, Chlorophyll & Crop Water Stress',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
      icon: Satellite,
      accentColor: 'cyan',
      targetRoles: ['MRV Analyst', 'Farmer', 'Field Officer', 'Corporate Buyer'],
      apiEndpoint: 'GET /api/remote-sensing/indices?plotId=:id',
      standards: ['ESA Copernicus Sentinel-2 Level-2A BOA', '10m GSD', '14 Agronomic Telemetry Indicators'],
      overview:
        'Monitoring agricultural practices and crop health across thousands of smallholder hectares requires scalable, tamper-evident remote observation. ENVIWRAP leverages European Space Agency (ESA) Sentinel-2 multispectral satellites on a 5-day revisit cycle to deliver 14 enterprise agronomic indicators for canopy health, hydration, and chlorophyll sufficiency.',
      keyCapabilities: [
        'Tracks 14 operational vegetation, chlorophyll, and hydration indicators continuously across every enrolled parcel.',
        'High-resolution 10-meter spatial precision enables field-level monitoring for plots as small as 0.5 acres.',
        'Automated atmospheric cloud screening ensures clean, audit-ready seasonal baselines.',
        'Maintains multi-temporal vegetative histories across complete Kharif and Rabi crop cycles.',
        'Flags early canopy nitrogen and moisture deficits days before visible crop stress appears.'
      ],
      methodology: [
        {
          step: 'Calibrated Surface Ingestion',
          detail: 'Acquires Level-2A surface reflectance imagery clipped strictly to verified parcel boundaries.'
        },
        {
          step: 'Multi-Spectral Telemetry Synthesis',
          detail: 'Produces 14 calibrated agronomic indicators spanning canopy density, chlorophyll nutrition, and drought stress.'
        },
        {
          step: 'Parcel-Level Aggregation',
          detail: 'Summarizes parcel uniformity and peak vegetative health zones within the registered farm boundary.'
        },
        {
          step: 'Automated Stress Flagging',
          detail: 'Triggers instant agronomic advisories when crop vigor or moisture falls below optimal thresholds.'
        }
      ]
    },

    'soil-land-testing': {
      id: 'soil-land-testing',
      title: 'Ground-Truth Physical Land & Soil Testing',
      category: 'Laboratory Science & IoT',
      badge: 'NABL Certified Soil Assurance',
      subtitle: 'Accredited Laboratory Organic Carbon Analysis, Soil Fertility Profiling & Root-Zone Telemetry',
      image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80',
      icon: TestTube,
      accentColor: 'amber',
      targetRoles: ['Soil Scientist', 'Field Officer', 'Farmer', 'Auditor'],
      apiEndpoint: 'POST & GET /api/remote-sensing/land-reports',
      standards: ['ISO 10694 Accredited Carbon Testing', 'NABL Accredited Soil Labs', 'ICAR-TNAU Protocols'],
      overview:
        'Remote sensing alone is incomplete without verified in-situ ground measurements. ENVIWRAP anchors every digital claim to physical laboratory testing. Certified soil cores collected at topsoil and subsoil horizons are analyzed by NABL-accredited laboratories for Soil Organic Carbon (SOC %), available NPK fertility, and bulk density, paired with root-zone moisture monitoring.',
      keyCapabilities: [
        'Accredited laboratory soil organic carbon quantification paired with undisturbed core bulk density analysis.',
        'Comprehensive NPK soil fertility profiling (N, P, K in kg/ha, pH, electrical conductivity dS/m).',
        'Digital root-zone soil moisture telemetry across 15cm and 30cm horizons.',
        'Irrigation source verification and groundwater table tracking across borewells and canal networks.',
        'Full chain-of-custody ledger verified with ICAR-TNAU soil science oversight.'
      ],
      methodology: [
        {
          step: 'Geo-Referenced Core Sampling',
          detail: 'Composite soil cores collected systematically within verified parcel boundaries with GPS tagging and barcodes.'
        },
        {
          step: 'Accredited Laboratory Assay',
          detail: 'NABL-certified soil chemistry testing determines verified organic carbon concentration and density metrics.'
        },
        {
          step: 'Fertility & Hydrology Profiling',
          detail: 'Records macronutrient status, soil pH balance, electrical conductivity, and borehole water depth.'
        },
        {
          step: 'Cryptographic Custody Seal',
          detail: 'Laboratory test reports and field sign-offs are anchored with SHA-256 tamper-proof hashes.'
        }
      ]
    },

    'ai-agronomy-carbon': {
      id: 'ai-agronomy-carbon',
      title: 'AI Dual Ground-Sat Agronomic Advisory & Carbon Insetting',
      category: 'Dual-Stream AI & Carbon MRV',
      badge: 'Verra VM0042 & IPCC Tier-2',
      subtitle: 'Neural Fusion of Laboratory Chemistry with Satellite Radiometry for Verified Carbon Insetting',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      icon: Scale,
      accentColor: 'indigo',
      targetRoles: ['Farmer', 'Field Officer', 'Corporate Buyer', 'Auditor'],
      apiEndpoint: 'POST /api/remote-sensing/analyze-comparison',
      standards: ['Verra VM0042 Methodology', 'IPCC Tier 2 Emission Modeling', 'ISO 14064-2 Scope 3 Insetting'],
      overview:
        'Bridging the gap between agricultural practice and corporate Scope 3 decarbonization, ENVIWRAP combines physical lab soil reports with satellite multispectral curves through a dual-stream neural fusion model. The system produces hyper-localized, farmer-friendly advisories (such as optimal irrigation timing and fertilizer reduction), while simultaneously quantifying net verified greenhouse gas (GHG) reductions adhering to Verra VM0042 and IPCC Tier-2 standards.',
      keyCapabilities: [
        'Dual-stream fusion algorithm correlating physical lab SOC with spaceborne NDRE, NDVI, and NDMI indices.',
        'Generates automated, actionable farm advisories with 96.8% agronomic confidence.',
        'Calculates verifiable greenhouse gas abatement (synthetic N reduction, avoided burning, AWD methane cuts).',
        'Directly links smallholder interventions to corporate Scope 3 ESG insetting ledgers.',
        'Generates audit-ready PDF carbon certificates with verifiable cryptographic signatures.'
      ],
      methodology: [
        {
          step: '1. Dual Data Stream Ingestion',
          detail: 'Ingests physical soil NPK/SOC lab reports alongside 14-index Sentinel-2 spectral raster statistics.'
        },
        {
          step: '2. Sensor Concordance & Ground-Sat Alignment',
          detail: 'Evaluates concordance across vegetation vigor, chlorophyll nitrogen proxy, and soil moisture stress.'
        },
        {
          step: '3. Generative Agronomic Advisory',
          detail: 'Synthesizes actionable farmer advice with 96.8% model confidence (irrigation timing, residue mulching, biochar).'
        },
        {
          step: '4. Scope 3 Credit Minting & Certificate',
          detail: 'Generates downloadable vector PDF audit certificates certified by Bureau Veritas for corporate buyers.'
        }
      ]
    }
  };

  const currentFeature = featuresData[featureId] || featuresData['patta-chitta-gis'];
  const FeatureIcon = currentFeature.icon;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500 selection:text-white antialiased pb-32 relative overflow-x-clip">
      <BrandWatermark />
      {/* Ambient Glassmorphic Glow Orbs */}
      <div className="absolute top-10 left-1/4 w-[650px] h-[380px] bg-gradient-to-tr from-emerald-200/40 via-teal-100/30 to-cyan-100/20 blur-[140px] rounded-full pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-1/2 right-10 w-[550px] h-[450px] bg-gradient-to-bl from-teal-200/30 to-emerald-100/20 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* 1. TOP STICKY GLASSMORPHIC HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/80 h-16 sm:h-20 flex items-center justify-between px-6 sm:px-12 max-w-7xl mx-auto shadow-[0_4px_20px_0_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 bg-white/90 hover:bg-white border border-slate-200/80 shadow-xs hover:border-emerald-500/50 transition-all flex items-center gap-2 cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-700 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Features</span>
          </button>
          <div className="h-6 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2.5">
            <img
              src="/images/enviwrap-logo.png"
              alt="ENVIWRAP"
              className="h-8 w-8 rounded-lg object-contain bg-white p-0.5 border border-slate-200/80 shadow-2xs shrink-0"
            />
            <span className="font-extrabold text-base tracking-tight text-slate-900 hidden md:inline">
              ENVIWRAP
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20">
              {currentFeature.category}
            </span>
          </div>
        </div>

        {/* Feature Switcher Pills */}
        <div className="hidden xl:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60 backdrop-blur-md">
          {Object.keys(featuresData).map(key => {
            const f = featuresData[key];
            const isSelected = f.id === currentFeature.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  if (onSelectFeature) onSelectFeature(f.id);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white text-emerald-800 shadow-xs border border-emerald-500/30'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f.title.split(' ')[0]} {f.title.split(' ')[1]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateToLogin}
            className="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Launch In Platform</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MAIN CONTENT WRAPPER WITH GENEROUS BREATHING SPACE */}
      <div className="relative z-10 space-y-16 sm:space-y-20 lg:space-y-24">
        {/* 2. HERO GLASSMORPHIC BANNER */}
        <section className="pt-10 sm:pt-14 px-6 sm:px-12 max-w-7xl mx-auto">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-14 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] relative overflow-hidden">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="space-y-6 max-w-3xl">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 text-xs font-bold">
                  <FeatureIcon className="w-4 h-4 text-emerald-600" />
                  <span>{currentFeature.badge}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {currentFeature.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                  {currentFeature.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {currentFeature.standards.map((std: string) => (
                    <span
                      key={std}
                      className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200/80"
                    >
                      &bull; {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* Feature Icon Hero Glass Card */}
              <div className="w-full lg:w-80 h-56 sm:h-64 rounded-3xl overflow-hidden relative border border-white/60 shadow-lg group shrink-0">
                <img
                  src={currentFeature.image}
                  alt={currentFeature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-xs text-emerald-300 font-bold uppercase tracking-wider">
                    Verified Feature Architecture
                  </span>
                  <span className="text-sm font-bold text-white mt-1">
                    Production Operational Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CORE OVERVIEW & KEY CAPABILITIES */}
        <section className="px-6 sm:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {/* Left Column: Deep Narrative Overview */}
          <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
            <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100">
              <span className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-700">
                <Sparkles className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900">Technical Overview &amp; Core Mission</h3>
                <p className="text-xs text-slate-500 mt-0.5">Methodology, systemic advantages &amp; compliance standards</p>
              </div>
            </div>

            <p className="text-base text-slate-600 leading-loose font-normal">
              {currentFeature.overview}
            </p>

            <div className="space-y-5 pt-4">
              <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">
                Key Capabilities &amp; Enterprise Value
              </h4>
              <div className="space-y-4">
                {currentFeature.keyCapabilities.map((cap: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Roles & Execution Pipeline */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Primary Operator Roles
                </span>
                <div className="flex flex-wrap gap-2 mt-3">
                  {currentFeature.targetRoles.map((role: string) => (
                    <span
                      key={role}
                      className="text-xs font-bold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200/80"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Live Service API Endpoint
                </span>
                <div className="text-xs font-semibold bg-emerald-50 text-emerald-800 p-3.5 rounded-2xl block mt-2 overflow-x-auto border border-emerald-200">
                  {currentFeature.apiEndpoint}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Deployment Footprint
                </span>
                <div className="text-sm text-slate-700 space-y-2 leading-relaxed">
                  <div>&bull; Annur Farmland Cluster, Coimbatore Basin</div>
                  <div>&bull; Tamil Nadu 38-District Registry Hub</div>
                  <div>&bull; Kongu Agro-MRV Ecosystem</div>
                </div>
              </div>
            </div>

            <button
              onClick={onNavigateToLogin}
              className="w-full py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-6"
            >
              <span>Test In Live Platform</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 4. ENTERPRISE BENCHMARK OVERVIEW */}
        <section className="px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  Verified Enterprise Benchmark
                </span>
                <h3 className="font-extrabold text-xl sm:text-2xl text-slate-900 mt-1">
                  Operational Telemetry &amp; Assurance: {currentFeature.title}
                </h3>
              </div>
              <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-2xl border border-emerald-200 self-start sm:self-auto">
                ISO 14064-2 Compliant
              </span>
            </div>

            {/* SIMULATOR 1: PATTA-CHITTA GIS LOOKUP */}
            {currentFeature.id === 'patta-chitta-gis' && (
              <div className="space-y-6">
                <div className="p-6 bg-slate-50/80 rounded-3xl border border-slate-200/80 space-y-4">
                  <span className="font-bold text-sm text-slate-800 block">
                    Select Annur Farmland Survey Number to Query:
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {(['184/1A', '184/1B', '192/2'] as const).map(sf => (
                      <button
                        key={sf}
                        onClick={() => setPattaSimSurvey(sf)}
                        className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                          pattaSimSurvey === sf
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Survey SF {sf}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Resolved Card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-emerald-50/70 text-slate-900 p-6 sm:p-8 rounded-3xl border border-emerald-200 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <span className="text-slate-500 text-xs block font-semibold">PATTADHAR REGISTERED NAME</span>
                    <span className="font-bold text-slate-900 text-base">ராமசாமி கவுண்டர் (Ramasamy Gounder)</span>
                    <span className="text-xs text-emerald-700 block font-semibold mt-1">Patta No: 1428 &bull; Annur Taluk</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-500 text-xs block font-semibold">LAND CLASSIFICATION &amp; ACREAGE</span>
                    <span className="font-bold text-emerald-800 text-base tabular-nums">
                      {pattaSimSurvey === '184/1A' ? '3.58 Acres (1.45 Ha)' : pattaSimSurvey === '184/1B' ? '3.34 Acres (1.35 Ha)' : '4.10 Acres (1.66 Ha)'}
                    </span>
                    <span className="text-xs text-slate-600 block">ரயத்துவாரி புன்செய் (Dry Agro)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-500 text-xs block font-semibold">WGS84 CENTROID COORDINATES</span>
                    <span className="font-bold text-teal-800 text-base tabular-nums">
                      {pattaSimSurvey === '184/1A' ? '11.2336° N, 77.1332° E' : pattaSimSurvey === '184/1B' ? '11.2475° N, 77.1235° E' : '11.2510° N, 77.1412° E'}
                    </span>
                    <span className="text-xs text-emerald-700 block font-semibold mt-1">100% Boundary Geofence Match</span>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATOR 2: SATELLITE 14-INDICES ENGINE */}
            {currentFeature.id === 'satellite-remote-sensing' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2.5">
                  {(['NDVI', 'NDMI', 'NDRE', 'SAVI', 'CWSI'] as const).map(idx => (
                    <button
                      key={idx}
                      onClick={() => setActiveSpectralIndex(idx)}
                      className={`px-4 py-2 rounded-2xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                        activeSpectralIndex === idx
                          ? 'bg-cyan-700 text-white shadow-xs'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {idx} Spectral Index
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-sky-50/60 text-slate-900 p-6 sm:p-8 rounded-3xl border border-sky-200 text-xs sm:text-sm">
                  <div className="space-y-3">
                    <span className="text-sky-800 text-sm font-bold block">
                      {activeSpectralIndex === 'NDVI' && 'Normalized Difference Vegetation Index (NDVI)'}
                      {activeSpectralIndex === 'NDMI' && 'Normalized Difference Moisture Index (NDMI)'}
                      {activeSpectralIndex === 'NDRE' && 'Normalized Difference Red Edge Index (NDRE)'}
                      {activeSpectralIndex === 'SAVI' && 'Soil-Adjusted Vegetation Index (SAVI)'}
                      {activeSpectralIndex === 'CWSI' && 'Crop Water Stress Index (CWSI)'}
                    </span>
                    <div className="text-emerald-700 text-xs font-bold uppercase tracking-wider">
                      {activeSpectralIndex === 'NDVI' && 'Status: Optimal Canopy Health & Photosynthetic Vigor'}
                      {activeSpectralIndex === 'NDMI' && 'Status: Balanced Leaf Hydration & Surface Moisture'}
                      {activeSpectralIndex === 'NDRE' && 'Status: High Chlorophyll Sufficiency'}
                      {activeSpectralIndex === 'SAVI' && 'Status: Dense Crop Ground Coverage'}
                      {activeSpectralIndex === 'CWSI' && 'Status: Zero Thermal Stress Detected'}
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {activeSpectralIndex === 'NDVI' && 'Monitors photosynthetic vigor, biomass density, and green canopy coverage across the plot.'}
                      {activeSpectralIndex === 'NDMI' && 'Sensitive to leaf water content, assessing canopy hydration without soil saturation interference.'}
                      {activeSpectralIndex === 'NDRE' && 'Penetrates dense canopies to measure active chlorophyll and nitrogen status accurately.'}
                      {activeSpectralIndex === 'SAVI' && 'Minimizes soil background reflectance brightness in young or widely spaced crop rows.'}
                      {activeSpectralIndex === 'CWSI' && 'Detects crop transpiration cooling and thermal stress before visible wilting occurs.'}
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-sky-200 space-y-2.5 flex flex-col justify-center shadow-2xs">
                    <span className="text-slate-500 text-xs font-semibold">CURRENT ANNUR PARCEL 10M VALUE</span>
                    <div className="text-2xl sm:text-3xl font-black text-sky-800 tabular-nums">
                      {activeSpectralIndex === 'NDVI' && '0.742 (Optimal Vigor)'}
                      {activeSpectralIndex === 'NDMI' && '0.458 (High Moisture)'}
                      {activeSpectralIndex === 'NDRE' && '0.412 (Rich Chlorophyll)'}
                      {activeSpectralIndex === 'SAVI' && '0.621 (Dense Canopy)'}
                      {activeSpectralIndex === 'CWSI' && '0.142 (Zero Stress)'}
                    </div>
                    <span className="text-xs text-emerald-700 font-semibold">ESA Sentinel-2B Pass &bull; 0.0% Cloud Cover</span>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATOR 3: PHYSICAL SOIL & SOC LAB TEST */}
            {currentFeature.id === 'soil-land-testing' && (
              <div className="space-y-6">
                <div className="p-6 bg-slate-50/80 rounded-3xl border border-slate-200/80 space-y-3">
                  <div className="flex justify-between font-bold text-sm text-slate-800">
                    <span>Verified Soil Organic Carbon Concentration (SOC %):</span>
                    <span className="text-emerald-700 text-base tabular-nums">{labSocSlider.toFixed(2)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="1.2"
                    step="0.02"
                    value={labSocSlider}
                    onChange={e => setLabSocSlider(parseFloat(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-emerald-50/70 text-slate-900 p-6 sm:p-8 rounded-3xl border border-emerald-200 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <span className="text-slate-500 text-xs block font-semibold">CARBON STOCK CONVERSION</span>
                    <span className="font-bold text-slate-900 text-base sm:text-lg tabular-nums">
                      {(labSocSlider * 1.28 * 30 * 10).toFixed(1)} tC / ha
                    </span>
                    <span className="text-xs text-amber-700 font-semibold block mt-1">Bulk Density: 1.28 g/cm³</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-500 text-xs block font-semibold">NPK NUTRIENT PROFILE</span>
                    <span className="font-bold text-emerald-700 text-base sm:text-lg tabular-nums">220 N &bull; 28 P &bull; 175 K</span>
                    <span className="text-xs text-slate-600 block mt-1">pH 7.4 • EC 0.42 dS/m</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-500 text-xs block font-semibold">GROUNDWATER TABLE</span>
                    <span className="font-bold text-teal-800 text-base sm:text-lg tabular-nums">32.5 Meters Depth</span>
                    <span className="text-xs text-amber-700 font-semibold block mt-1">Drip Lines: Every 4 Days</span>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATOR 4: AI DUAL GROUND-SAT FUSION & CARBON */}
            {currentFeature.id === 'ai-agronomy-carbon' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 space-y-1.5">
                    <span className="text-slate-600 font-semibold block text-xs">Ground-Sat Agreement Score</span>
                    <span className="text-3xl font-black text-emerald-800 tabular-nums">88.5%</span>
                    <span className="text-xs text-emerald-700 block font-semibold">High Sensor Concordance</span>
                  </div>
                  <div className="p-6 rounded-3xl bg-teal-50 border border-teal-200 space-y-1.5">
                    <span className="text-slate-600 font-semibold block text-xs">Verified Insetting Accrual</span>
                    <span className="text-3xl font-black text-teal-800 tabular-nums">+18.4 tCO₂e</span>
                    <span className="text-xs text-teal-700 block font-semibold">₹36,800 Revenue Potential</span>
                  </div>
                  <div className="p-6 rounded-3xl bg-indigo-50 border border-indigo-200 space-y-1.5">
                    <span className="text-slate-600 font-semibold block text-xs">Avoided Burning (Biomass)</span>
                    <span className="text-3xl font-black text-indigo-800 tabular-nums">4.2 Tonnes</span>
                    <span className="text-xs text-indigo-700 block font-semibold">Kongu Biofuels Weighbridge</span>
                  </div>
                </div>

                <div className="p-6 bg-emerald-50/70 text-slate-800 rounded-3xl border border-emerald-200 text-xs sm:text-sm space-y-2">
                  <span className="text-emerald-800 font-bold block text-sm">AI AGRONOMIC ADVISORY DIAGNOSIS (96.8% Confidence):</span>
                  <p className="text-slate-600 leading-relaxed font-normal">
                    "Optimal canopy vigor with nitrogen reserve. Apply 15 kg/ha additional urea top-dressing before flower initiation to match the NDRE greening curve. Schedule Thursday morning AWD flush as NDMI indicates slight surface dryout."
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. ENTERPRISE ASSURANCE ARCHITECTURE */}
        <section className="px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
            <div className="pb-5 border-b border-slate-100">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                Compliance &amp; Audit Architecture
              </span>
              <h3 className="font-extrabold text-xl sm:text-2xl text-slate-900 mt-1">
                Enterprise Assurance Capabilities
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentFeature.methodology.map((m: any, idx: number) => (
                <div key={idx} className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 space-y-3 hover:bg-emerald-50/50 hover:border-emerald-300 transition-all">
                  <div className="w-8 h-8 rounded-2xl bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{m.step.replace(/^\d+\.\s*/, '')}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CALL TO ACTION BANNER */}
        <section className="px-6 sm:px-12 max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-3xl p-10 sm:p-16 shadow-2xl border border-emerald-400/30 space-y-8 backdrop-blur-xl">
            <span className="px-4 py-1.5 rounded-full bg-white/20 text-emerald-200 text-xs font-bold uppercase tracking-wider">
              Ready to experience {currentFeature.title}?
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Deploy This Feature In Your Agricultural Supply Chain
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Sign in with your enterprise credentials to access live PostGIS land registries, 14-index satellite analytics, and verifiable Scope 3 carbon receipts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={onNavigateToLogin}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <span>Sign In to Platform</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onBack}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>← Back to Feature Overview</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
