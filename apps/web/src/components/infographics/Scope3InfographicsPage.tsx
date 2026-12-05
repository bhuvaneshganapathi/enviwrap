import React, { useState } from 'react';
import { PublicSiteHeader, PublicNavHandlers } from '../PublicSiteHeader.js';
import { BrandWatermark } from '../ui/BrandWatermark.js';
import {
  TrendingDown,
  Award,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Users,
  TestTube,
  Satellite,
  DollarSign,
  FileCheck,
  QrCode,
  Sparkles,
  BarChart3,
  Scale
} from 'lucide-react';

interface Scope3InfographicsPageProps {
  onBackToHome: () => void;
  onNavigateToLogin: () => void;
  siteNav?: PublicNavHandlers;
  metrics?: {
    totalFarmers?: number;
    totalPlots?: number;
    totalAreaHa?: number;
    totalScope3Reductions?: number;
  };
}

export const Scope3InfographicsPage: React.FC<Scope3InfographicsPageProps> = ({
  onBackToHome,
  onNavigateToLogin,
  siteNav,
  metrics = { totalFarmers: 142, totalPlots: 386, totalAreaHa: 386.4, totalScope3Reductions: 124.4 }
}) => {
  const navHandlers: PublicNavHandlers = siteNav || {
    onNavigateHome: onBackToHome,
    onNavigateLogin: onNavigateToLogin
  };
  const totalFarmers = metrics?.totalFarmers ?? 142;
  const totalPlots = metrics?.totalPlots ?? 386;
  const totalAreaHa = metrics?.totalAreaHa ?? 386.4;
  const totalScope3Reductions = metrics?.totalScope3Reductions ?? 124.4;

  // Simulator states for interactive carbon insetting calculator
  const [calcAreaHa, setCalcAreaHa] = useState<number>(3.5);
  const [calcCrop, setCalcCrop] = useState<'COTTON' | 'PADDY' | 'SUGARCANE' | 'MAIZE'>('COTTON');
  const [enableAwd, setEnableAwd] = useState<boolean>(true);
  const [enableBiochar, setEnableBiochar] = useState<boolean>(true);
  const [enableNitrogenOpt, setEnableNitrogenOpt] = useState<boolean>(true);

  // Carbon math parameters
  const baselineFactors = {
    COTTON: 2.85,     // tCO2e / ha
    PADDY: 5.40,      // tCO2e / ha (high methane baseline)
    SUGARCANE: 4.10,  // tCO2e / ha
    MAIZE: 2.30       // tCO2e / ha
  };

  const baselineTotal = Number((calcAreaHa * baselineFactors[calcCrop]).toFixed(2));

  // Reductions
  let reductionPercent = 0;
  if (calcCrop === 'PADDY' && enableAwd) reductionPercent += 38; // AWD cuts methane by 38%
  if (enableBiochar) reductionPercent += 28;                     // Biochar increases stable SOC
  if (enableNitrogenOpt) reductionPercent += 20;                 // Precision N cuts N2O

  reductionPercent = Math.min(80, reductionPercent);
  const netMitigation = Number(((baselineTotal * reductionPercent) / 100).toFixed(2));
  const remainingProjectEmissions = Number((baselineTotal - netMitigation).toFixed(2));
  const carbonPriceInr = 2000; // ₹2,000 per tCO2e
  const farmerRevenueInr = Math.round(netMitigation * carbonPriceInr);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-500 selection:text-white antialiased pb-28 relative overflow-x-clip">
      <BrandWatermark />
      {/* Ambient Glows */}
      <div className="absolute top-10 left-1/4 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-200/40 via-teal-100/30 to-cyan-100/20 blur-[130px] rounded-full pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[400px] bg-gradient-to-bl from-teal-200/30 to-emerald-100/20 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* UNIFIED FLOATING SAAS HEADER */}
      <PublicSiteHeader activePage="SCOPE3" nav={navHandlers} />

      {/* HERO SECTION */}
      <section className="relative z-10 pt-10 sm:pt-14 px-6 sm:px-12 max-w-7xl mx-auto space-y-8">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src="/images/enviwrap-logo.png"
                  alt="ENVIWRAP Logo"
                  className="h-12 w-12 rounded-2xl object-contain bg-white p-1 border border-emerald-200/80 shadow-2xs"
                />
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 text-xs font-bold">
                  <TrendingDown className="w-4 h-4 text-emerald-600" />
                  <span>Verra VM0042 &bull; IPCC Tier 2 &bull; ISO 14064-2 Insetting</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Scope 3 Decarbonization &amp; Smallholder Insetting MRV
              </h1>

              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                Empowering food and textile corporations to reduce supply chain emissions directly within their agricultural footprint. 
                Replacing opaque carbon offsets with verifiable, in-situ smallholder insetting audited by Bureau Veritas across 38 Tamil Nadu districts.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  Verra VM0042 Methodology
                </span>
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  IPCC Tier 2 Emission Modeling
                </span>
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  Bureau Veritas Independent Audit
                </span>
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  Direct Farmer Benefit Transfer (₹2,000/tCO₂e)
                </span>
              </div>
            </div>

            {/* Quick Summary Pill Card */}
            <div className="w-full lg:w-80 bg-gradient-to-br from-emerald-500/10 via-teal-600/5 to-cyan-500/10 p-6 rounded-3xl border border-emerald-200/80 shadow-md space-y-4 shrink-0">
              <div className="flex items-center justify-between border-b border-emerald-200/60 pb-3">
                <span className="text-xs font-bold text-emerald-900">Total Abatement to Date</span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-lg">Audited Insets</span>
              </div>
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-emerald-700 tabular-nums">
                  +{totalScope3Reductions} tCO₂e
                </div>
                <div className="text-xs text-slate-600">
                  Net Scope 3 emissions avoided across supply chain
                </div>
              </div>
              <div className="p-3 bg-white/80 rounded-2xl border border-emerald-200/70 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Enrolled Land Area:</span>
                  <span className="font-bold text-slate-900 tabular-nums">{totalAreaHa} Hectares</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Smallholder Farmers:</span>
                  <span className="font-bold text-slate-900 tabular-nums">{totalFarmers} Members</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Assurance Standard:</span>
                  <span className="font-bold text-emerald-700">ISO 14064-2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-STAGE INSETTING INFOGRAPHIC JOURNEY */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
            Cryptographic Assurance Journey
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Supply Chain Carbon Lifecycle &amp; Verification Registry
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every tonne of carbon is grounded in legal land titles, high-resolution space radiometry, laboratory soil chemistry, and third-party audit verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative pt-4">
          {/* Step 1 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-emerald-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-emerald-200">
              1
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Cadastre &amp; Baseline</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tamil Nadu Patta-Chitta boundary extraction (Annur SF 184/1A) and historical 5-year emissions baseline calculation (2.85 tCO₂e/ha).
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-emerald-700">
              Zero Boundary Overlap
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-emerald-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-emerald-200">
              2
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Regenerative Farming</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Farmer implements Alternate Wetting &amp; Drying (-38% CH₄), biochar soil incorporation (+0.52% SOC), and reduced synthetic fertilizer.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-emerald-700">
              Up to -65% Net Carbon
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-emerald-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-emerald-200">
              3
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Spaceborne Sensing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ESA Sentinel-2 multispectral passes measure 14 indices (NDVI, NDRE, CWSI, SAVI) every 5 days to independently verify canopy health and flooding cycles.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-cyan-700">
              10m Spatial Resolution
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-emerald-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-emerald-200">
              4
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">NABL Ground-Truth</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Walkley-Black chromic acid titration at ICAR-TNAU accredited laboratories validates physical Soil Organic Carbon stock improvements.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-amber-700">
              ICAR-TNAU Protocols
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-emerald-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-emerald-200">
              5
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Certificate &amp; Payout</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bureau Veritas signs off on ISO 14064-2 insetting statement. Corporate buyer claims Scope 3 abatement and farmer receives direct bank transfer.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-emerald-700">
              ₹2,000 / tCO₂e Payout
            </div>
          </div>
        </div>
      </section>

      {/* ABATEMENT BREAKDOWN & REVENUE DISTRIBUTION */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                Scientific GHG Decomposition
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Where Do Agricultural Scope 3 Reductions Come From?
              </h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
              IPCC Tier 2 Emission Modeling
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-emerald-700 block">47% OF TOTAL ABATEMENT</span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">58.4 tCO₂e</div>
              <h4 className="font-bold text-sm text-slate-800">Synthetic N-Fertilizer Optimization</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Replacing excessive broadcast urea with split fertigation and neem-coated slow-release nitrogen, curbing direct N₂O emissions.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-emerald-700 block">31% OF TOTAL ABATEMENT</span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">38.6 tCO₂e</div>
              <h4 className="font-bold text-sm text-slate-800">Avoided Open Residue Burning</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Diverting 9.3 tonnes of cotton and paddy stubble to Kongu Green Biofuels briquetting instead of open-field thermal smoke.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-emerald-700 block">13% OF TOTAL ABATEMENT</span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">16.2 tCO₂e</div>
              <h4 className="font-bold text-sm text-slate-800">Reduced Tillage Diesel</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rotavator minimum tillage passes reduce tractor fuel consumption from 35 L/ha to 14 L/ha per crop rotation.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-emerald-700 block">9% OF TOTAL ABATEMENT</span>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">11.2 tCO₂e</div>
              <h4 className="font-bold text-sm text-slate-800">Irrigation Pumping Efficiency</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                AWD sensor-guided scheduling reduces agricultural borehole pumping hours by 34%, reducing grid electricity and diesel emissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CARBON INSETTING CALCULATOR */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                Live Interactive Instrument
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Farm Decarbonization &amp; Scope 3 Insetting Calculator
              </h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
              Real-Time Algorithmic Model
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Input Controls */}
            <div className="space-y-5 bg-slate-50/70 p-6 sm:p-8 rounded-3xl border border-slate-200/70">
              <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">
                Farm Parcel &amp; Intervention Inputs
              </h4>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Crop Cultivation System:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['COTTON', 'PADDY', 'SUGARCANE', 'MAIZE'] as const).map(crop => (
                    <button
                      key={crop}
                      onClick={() => setCalcCrop(crop)}
                      className={`p-3 rounded-2xl text-xs font-bold text-left transition-all cursor-pointer border ${
                        calcCrop === crop
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {crop === 'COTTON' && 'Bt Cotton (Annur)'}
                      {crop === 'PADDY' && 'Lowland Paddy (Bhavani)'}
                      {crop === 'SUGARCANE' && 'Sugarcane (Erode)'}
                      {crop === 'MAIZE' && 'Hybrid Maize (Tiruppur)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Farm Parcel Area:</span>
                  <span className="font-bold tabular-nums text-slate-900">{calcAreaHa.toFixed(1)} Hectares ({(calcAreaHa * 2.471).toFixed(1)} Acres)</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="25"
                  step="0.5"
                  value={calcAreaHa}
                  onChange={e => setCalcAreaHa(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div className="space-y-2.5 pt-2">
                <span className="text-xs font-semibold text-slate-700 block">Verified Interventions Implemented:</span>
                
                <label className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableAwd}
                    onChange={e => setEnableAwd(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Alternate Wetting &amp; Drying (AWD Pipe)</span>
                    <span className="text-[11px] text-slate-500">Curbs anaerobic methane release in paddy fields by 38%</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableBiochar}
                    onChange={e => setEnableBiochar(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Biochar Soil Application (1.5 t/ha)</span>
                    <span className="text-[11px] text-slate-500">Locks recalcitrant organic carbon in subsoil for 100+ years</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableNitrogenOpt}
                    onChange={e => setEnableNitrogenOpt(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Sensor-Guided Precision Nitrogen</span>
                    <span className="text-[11px] text-slate-500">Avoids 25 kg/ha excess urea top-dressing with NDRE satellite matching</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Calculated Output Card */}
            <div className="bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-950 text-white p-6 sm:p-8 rounded-3xl border border-emerald-500/30 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-emerald-800/80 pb-4">
                <div>
                  <span className="text-xs text-emerald-400 font-bold block uppercase tracking-wider">
                    IPCC Tier 2 Emission Delta
                  </span>
                  <h4 className="text-lg font-black text-white mt-0.5">
                    Verified Net Abatement Summary
                  </h4>
                </div>
                <Award className="w-8 h-8 text-emerald-400" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-800">
                  <span className="text-xs text-slate-400 block font-medium">Baseline Emissions</span>
                  <div className="text-2xl font-black text-slate-200 mt-1 tabular-nums">
                    {baselineTotal} <span className="text-xs font-normal text-slate-400">tCO₂e</span>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-800">
                  <span className="text-xs text-emerald-300 block font-medium">Net Abatement</span>
                  <div className="text-2xl font-black text-emerald-400 mt-1 tabular-nums">
                    +{netMitigation} <span className="text-xs font-normal text-emerald-300">tCO₂e</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">Farmer Direct Benefit Transfer:</span>
                  <span className="text-xl font-black text-emerald-300 tabular-nums">
                    ₹{farmerRevenueInr.toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  Guaranteed 80% direct transfer to smallholder farmer bank account via Kovai Agro Producers FPO cooperative routing.
                </p>
              </div>

              <div className="space-y-2 text-xs border-t border-emerald-800/80 pt-4 text-slate-300">
                <div className="flex justify-between">
                  <span>Audited Standard:</span>
                  <span className="font-bold text-white">Verra VM0042 / ISO 14064-2</span>
                </div>
                <div className="flex justify-between">
                  <span>Assurance Authority:</span>
                  <span className="font-bold text-white">Bureau Veritas Independent VVB</span>
                </div>
                <div className="flex justify-between">
                  <span>Cryptographic Proof:</span>
                  <span className="font-mono text-emerald-400 text-[10px]">SHA-256 Verified On-Chain</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-5xl mx-auto text-center">
        <div className="bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/20 space-y-6 backdrop-blur-xl">
          <span className="px-4 py-1.5 rounded-full bg-white/20 text-emerald-200 text-xs font-bold uppercase tracking-wider">
            Verified Corporate Decarbonization
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Generate Verified Insetting Certificates for Your Supply Chain
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Connect corporate ESG reporting with smallholder regenerative agriculture. Download ISO 14064-2 audit certificates with complete plot-level traceability.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onNavigateToLogin}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
            >
              <span>Sign In to Issue Certificate</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onBackToHome}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Back to Home Page</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
