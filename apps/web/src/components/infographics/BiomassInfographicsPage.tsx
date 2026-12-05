import React, { useState } from 'react';
import { PublicSiteHeader, PublicNavHandlers } from '../PublicSiteHeader.js';
import { BrandWatermark } from '../ui/BrandWatermark.js';
import {
  Truck,
  Scale,
  Flame,
  Leaf,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  TrendingDown,
  Factory,
  Zap,
  BarChart3,
  FileText,
  QrCode,
  Award,
  Sparkles,
  RefreshCw,
  Layers
} from 'lucide-react';

interface BiomassInfographicsPageProps {
  onBackToHome: () => void;
  onNavigateToLogin: () => void;
  siteNav?: PublicNavHandlers;
  metrics?: {
    totalBiomassTonnes?: number;
    totalScope3Reductions?: number;
  };
}

export const BiomassInfographicsPage: React.FC<BiomassInfographicsPageProps> = ({
  onBackToHome,
  onNavigateToLogin,
  siteNav,
  metrics = { totalBiomassTonnes: 9.3, totalScope3Reductions: 124.4 }
}) => {
  const navHandlers: PublicNavHandlers = siteNav || {
    onNavigateHome: onBackToHome,
    onNavigateLogin: onNavigateToLogin
  };
  const totalBiomassTonnes = metrics?.totalBiomassTonnes ?? 9.3;
  const totalScope3Reductions = metrics?.totalScope3Reductions ?? 124.4;

  // Simulator states for interactive truck slip
  const [truckNo, setTruckNo] = useState('TN-38-BZ-4109');
  const [feedstockType, setFeedstockType] = useState<'COTTON_STALK' | 'PADDY_STRAW' | 'BAGASSE' | 'GROUNDNUT_SHELL'>('COTTON_STALK');
  const [grossWeight, setGrossWeight] = useState(14850);
  const [tareWeight, setTareWeight] = useState(6250);
  const [moisturePercent, setMoisturePercent] = useState(9.8);

  const netWeightKg = Math.max(0, grossWeight - tareWeight);
  const netTonnes = Number((netWeightKg / 1000).toFixed(2));
  const avoidedSmokeCo2 = Number((netTonnes * 2.0).toFixed(2));
  const thermalCoalReplacedTonnes = Number((netTonnes * 0.85).toFixed(2));

  // Feedstock details
  const feedstockProfiles = {
    COTTON_STALK: {
      name: 'Cotton Stalk & Shredded Twigs',
      calorific: 4200,
      moistureAvg: '9.8%',
      ash: '4.2%',
      coalRatio: '0.86:1',
      region: 'Annur & Pollachi Tract'
    },
    PADDY_STRAW: {
      name: 'Baled Paddy Straw (Anti-Stubble Burning)',
      calorific: 3650,
      moistureAvg: '11.2%',
      ash: '8.5%',
      coalRatio: '0.78:1',
      region: 'Thanjavur & Bhavani Basin'
    },
    BAGASSE: {
      name: 'Depithed Sugarcane Bagasse',
      calorific: 3950,
      moistureAvg: '10.5%',
      ash: '3.8%',
      coalRatio: '0.82:1',
      region: 'Erode & Sathyamangalam'
    },
    GROUNDNUT_SHELL: {
      name: 'High-Lignin Groundnut Shell Husks',
      calorific: 4500,
      moistureAvg: '8.4%',
      ash: '3.1%',
      coalRatio: '0.94:1',
      region: 'Dharapuram & Tiruppur'
    }
  };

  const currentProfile = feedstockProfiles[feedstockType];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-amber-500 selection:text-white antialiased pb-28 relative overflow-x-clip">
      <BrandWatermark />
      {/* Ambient Glows */}
      <div className="absolute top-10 left-1/4 w-[600px] h-[350px] bg-gradient-to-tr from-amber-200/40 via-orange-100/30 to-emerald-100/20 blur-[130px] rounded-full pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[400px] bg-gradient-to-bl from-amber-200/30 to-yellow-100/20 blur-[140px] rounded-full pointer-events-none z-0" />

      {/* UNIFIED FLOATING SAAS HEADER */}
      <PublicSiteHeader activePage="BIOMASS" nav={navHandlers} />

      {/* HERO SECTION */}
      <section className="relative z-10 pt-10 sm:pt-14 px-6 sm:px-12 max-w-7xl mx-auto space-y-8">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src="/images/enviwrap-logo.png"
                  alt="ENVIWRAP Logo"
                  className="h-12 w-12 rounded-2xl object-contain bg-white p-1 border border-amber-200/80 shadow-2xs"
                />
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-800 border border-amber-500/20 text-xs font-bold">
                  <Truck className="w-4 h-4 text-amber-600" />
                  <span>Agricultural Residue Sourcing & Circular Bioeconomy</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Biomass Supply Chain & Certified Biofuel MRV
              </h1>

              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                Transforming smallholder agricultural crop residue into standardized industrial biofuel briquettes. 
                Integrating Avery Weighbridge automation, ASTM/ISO laboratory calorific analysis, and zero-stubble burning certification across Tamil Nadu agro-industrial clusters.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  Avery India Class III Scales
                </span>
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  4,200 kcal/kg GCV Clean Fuel
                </span>
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  Below 12% Moisture Threshold
                </span>
                <span className="text-xs font-semibold bg-slate-100/80 text-slate-700 px-3.5 py-1.5 rounded-xl border border-slate-200">
                  1.48 tCO₂e Avoided Burn / Tonne
                </span>
              </div>
            </div>

            {/* Quick Summary Pill Card */}
            <div className="w-full lg:w-80 bg-gradient-to-br from-amber-500/10 via-amber-600/5 to-emerald-500/10 p-6 rounded-3xl border border-amber-200/80 shadow-md space-y-4 shrink-0">
              <div className="flex items-center justify-between border-b border-amber-200/60 pb-3">
                <span className="text-xs font-bold text-amber-900">Total Sourced to Date</span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-lg">Verified Active</span>
              </div>
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-amber-700 tabular-nums">
                  {totalBiomassTonnes} Tonnes
                </div>
                <div className="text-xs text-slate-600">
                  {(totalBiomassTonnes * 1000).toLocaleString()} kg residue aggregated
                </div>
              </div>
              <div className="p-3 bg-white/80 rounded-2xl border border-amber-200/70 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Stubble Burn Avoided:</span>
                  <span className="font-bold text-emerald-700 tabular-nums">+{(totalBiomassTonnes * 2.0).toFixed(1)} tCO₂e</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Boiler Coal Displaced:</span>
                  <span className="font-bold text-slate-900 tabular-nums">{(totalBiomassTonnes * 0.85).toFixed(1)} Tonnes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Processing Hub:</span>
                  <span className="font-bold text-slate-800">Kongu Biofuels #2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-STAGE SUPPLY CHAIN INFOGRAPHIC JOURNEY */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
            End-to-End Circular Supply Chain Flow
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            The Industrial Biomass Journey: Farm Gate to Green Boiler
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every step is mathematically tracked with geofenced collection proofs, certified weighbridge intake, and ISO calorific lab assays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative pt-4">
          {/* Step 1 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-amber-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-amber-200">
              1
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Farm Gate Harvest</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Collection of post-harvest cotton stalks, paddy straw, and sugarcane bagasse at Annur farm clusters, completely eliminating open stubble burning.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-emerald-700">
              Zero Stubble Burning
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-amber-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-amber-200">
              2
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Weighbridge Scale</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trucks arrive at certified Avery India Class III weighbridges. Automated Gross, Tare, and Net weight logging with tamper-proof scale slips.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-amber-700">
              ±0.05% Class III Precision
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-amber-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-amber-200">
              3
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Moisture & Calorific Lab</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Core samples are oven-dried to confirm moisture &lt;12%. Bomb calorimeter measures Gross Calorific Value (4,200 kcal/kg minimum).
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-cyan-700">
              ASTM D5865 Certified
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-amber-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-amber-200">
              4
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Briquetting & Densification</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hydraulic extrusion presses densify raw residue into high-density 90mm solid biofuel briquettes (1.25 g/cm³ density) at SIPCOT Perundurai.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-indigo-700">
              1.25 g/cm³ High Density
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3 hover:border-amber-400 hover:shadow-md transition-all text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-base mx-auto shadow-xs border border-emerald-200">
              5
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-slate-900">Coal Displacement</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Delivered to industrial textile & paper boilers across Coimbatore and Tiruppur, replacing high-emission imported thermal coal 1:0.85.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[11px] font-semibold text-emerald-700">
              -1.48 tCO₂e Fossil Abatement
            </div>
          </div>
        </div>
      </section>

      {/* COMPARATIVE INFOGRAPHICS: BIOFUEL VS FOSSIL COAL */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                Industrial Energy Metrics
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Calorific Performance & Emissions Abatement Comparison
              </h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 self-start sm:self-auto">
              ISO 17225 Standard Compliant
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Biofuel Briquette Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-50/70 to-teal-50/40 border border-emerald-200/80 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-xs">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">ENVIWRAP Standard Biofuel Briquette</h4>
                    <p className="text-xs text-slate-500">Agricultural Cotton Stalk & Paddy Straw Biomass</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Clean Biogenic
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/90 border border-emerald-100">
                  <span className="text-xs text-slate-500 block font-medium">Gross Calorific Value</span>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1 tabular-nums">
                    4,200 <span className="text-xs font-semibold text-slate-500">kcal/kg</span>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 border border-emerald-100">
                  <span className="text-xs text-slate-500 block font-medium">Fossil CO₂ Emission</span>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1 tabular-nums">
                    0.00 <span className="text-xs font-semibold text-slate-500">kg CO₂/kg</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1.5 border-b border-emerald-100/60">
                  <span className="text-slate-600">Average Moisture Content:</span>
                  <span className="font-bold text-slate-900 tabular-nums">9.8% (Guaranteed &lt;12%)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-emerald-100/60">
                  <span className="text-slate-600">Ash Content:</span>
                  <span className="font-bold text-slate-900 tabular-nums">4.2% (Low Clinker Formation)</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-600">Local Farmer Benefit:</span>
                  <span className="font-bold text-emerald-700">₹1,800 to ₹2,400 / Tonne Residue</span>
                </div>
              </div>
            </div>

            {/* Imported Coal Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-100/80 to-slate-50/50 border border-slate-200/80 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-800 text-white flex items-center justify-center font-bold shadow-xs">
                    <Factory className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900">Imported Indonesian Thermal Coal</h4>
                    <p className="text-xs text-slate-500">Conventional Industrial Fossil Fuel</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-700">
                  High Fossil Carbon
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-200">
                  <span className="text-xs text-slate-500 block font-medium">Gross Calorific Value</span>
                  <div className="text-2xl sm:text-3xl font-black text-slate-800 mt-1 tabular-nums">
                    3,800 <span className="text-xs font-semibold text-slate-500">kcal/kg</span>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-200">
                  <span className="text-xs text-slate-500 block font-medium">Fossil CO₂ Emission</span>
                  <div className="text-2xl sm:text-3xl font-black text-rose-700 mt-1 tabular-nums">
                    2.42 <span className="text-xs font-semibold text-slate-500">kg CO₂/kg</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-600">Average Moisture Content:</span>
                  <span className="font-bold text-slate-900 tabular-nums">18.5% (High Water Mass)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-600">Ash Content:</span>
                  <span className="font-bold text-slate-900 tabular-nums">14.8% (Heavy Fly Ash &amp; SOx)</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-600">Local Farmer Benefit:</span>
                  <span className="font-bold text-rose-700">₹0 (Import Outflow)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TRUCK SLIP & WEIGHBRIDGE SIMULATOR */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-7xl mx-auto space-y-6">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-white/80 shadow-[0_8px_32px_0_rgba(15,23,42,0.06)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                Live Interactive Instrument
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Avery Class III Weighbridge Slip &amp; Delivery Ticket Desk
              </h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
              Live Test Bench
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Input Controls */}
            <div className="space-y-5 bg-slate-50/70 p-6 sm:p-8 rounded-3xl border border-slate-200/70">
              <h4 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">
                Weighbridge Inbound Parameters
              </h4>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Feedstock Residue Type:</label>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(feedstockProfiles) as Array<keyof typeof feedstockProfiles>).map(type => (
                    <button
                      key={type}
                      onClick={() => setFeedstockType(type)}
                      className={`p-3 rounded-2xl text-xs font-bold text-left transition-all cursor-pointer border ${
                        feedstockType === type
                          ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {feedstockProfiles[type].name.split(' ')[0]} {feedstockProfiles[type].name.split(' ')[1]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Truck License Plate:</label>
                  <input
                    type="text"
                    value={truckNo}
                    onChange={e => setTruckNo(e.target.value.toUpperCase())}
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white font-bold text-xs uppercase"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Moisture Content (%):</label>
                  <input
                    type="number"
                    step="0.1"
                    min="5"
                    max="25"
                    value={moisturePercent}
                    onChange={e => setMoisturePercent(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-white font-bold text-xs tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Gross Scale Weight (Truck + Feedstock):</span>
                  <span className="font-bold tabular-nums text-slate-900">{grossWeight.toLocaleString()} kg</span>
                </div>
                <input
                  type="range"
                  min="8000"
                  max="25000"
                  step="50"
                  value={grossWeight}
                  onChange={e => setGrossWeight(parseInt(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Tare Weight (Empty Truck):</span>
                  <span className="font-bold tabular-nums text-slate-900">{tareWeight.toLocaleString()} kg</span>
                </div>
                <input
                  type="range"
                  min="4000"
                  max="10000"
                  step="50"
                  value={tareWeight}
                  onChange={e => setTareWeight(parseInt(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs space-y-1">
                <span className="font-bold text-amber-900 block">Active Feedstock Specification:</span>
                <p className="text-slate-700">
                  {currentProfile.name} sourced from {currentProfile.region}. Gross Calorific Value: <b>{currentProfile.calorific} kcal/kg</b>. Coal replacement ratio: <b>{currentProfile.coalRatio}</b>.
                </p>
              </div>
            </div>

            {/* Simulated Printed Receipt / Scale Slip */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-300 shadow-xl space-y-5 font-mono text-xs text-slate-800 relative">
              <div className="flex items-start justify-between border-b-2 border-dashed border-slate-300 pb-4">
                <div>
                  <div className="text-base font-black text-slate-900 tracking-tight">
                    KONGU GREEN BIOFUELS HUB #2
                  </div>
                  <div className="text-[10px] text-slate-500 font-sans">
                    Avery Weighbridge Terminal • SIPCOT Industrial Area, Perundurai
                  </div>
                  <div className="text-[10px] text-emerald-700 font-bold mt-0.5">
                    CERTIFIED CLASS III WEIGHBRIDGE • SLIP #WB-2026-8842
                  </div>
                </div>
                <QrCode className="w-12 h-12 text-slate-900 shrink-0" />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 block">TRUCK VEHICLE NO:</span>
                  <span className="font-bold text-slate-900">{truckNo}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">COMMODITY / RESIDUE:</span>
                  <span className="font-bold text-slate-900">{feedstockType}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">OPERATOR INTAKE GATE:</span>
                  <span className="font-bold text-slate-900">Gate #3 (Rajesh V)</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">MOISTURE SENSOR:</span>
                  <span className={`font-bold ${moisturePercent <= 12 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {moisturePercent.toFixed(1)}% {moisturePercent <= 12 ? '(PASSED)' : '(EXCEEDED)'}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-600">GROSS VEHICLE WEIGHT:</span>
                  <span className="font-bold tabular-nums">{grossWeight.toLocaleString()} KG</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">TARE TRUCK WEIGHT:</span>
                  <span className="font-bold tabular-nums">{tareWeight.toLocaleString()} KG</span>
                </div>
                <div className="flex justify-between text-sm font-black text-amber-800 border-t border-slate-300 pt-1.5">
                  <span>NET RESIDUE WEIGHT:</span>
                  <span className="tabular-nums">{netWeightKg.toLocaleString()} KG ({netTonnes} T)</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-[11px] font-sans text-emerald-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Environmental Decarbonization Equivalent:</span>
                </div>
                <div className="flex justify-between pt-0.5">
                  <span>Avoided Open Smoke Burning:</span>
                  <span className="font-bold tabular-nums">+{avoidedSmokeCo2} tCO₂e</span>
                </div>
                <div className="flex justify-between">
                  <span>Replaced Thermal Coal:</span>
                  <span className="font-bold tabular-nums">{thermalCoalReplacedTonnes} Tonnes Coal</span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 text-[10px] text-slate-500 font-mono flex items-center justify-between">
                <span>SHA-256: 7f8c92a1e0...b842</span>
                <span className="text-emerald-700 font-bold">AVERY VERIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="relative z-10 pt-12 px-6 sm:px-12 max-w-5xl mx-auto text-center">
        <div className="bg-gradient-to-br from-amber-800 via-amber-900 to-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/20 space-y-6 backdrop-blur-xl">
          <span className="px-4 py-1.5 rounded-full bg-white/20 text-amber-200 text-xs font-bold uppercase tracking-wider">
            Enterprise Industrial Biofuels
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Connect Your Biomass Logistics to ENVIWRAP?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Sign in as a Biomass Supply Chain Operator, FPO Aggregator, or Industrial Boiler Partner to manage live scale slips and delivery batches.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={onNavigateToLogin}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
            >
              <span>Sign In to Weighbridge Desk</span>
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
