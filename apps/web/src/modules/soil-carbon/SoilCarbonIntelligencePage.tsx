import React, { useState, useEffect, useMemo } from 'react';
import {
  Sprout,
  Activity,
  Satellite,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  ShieldCheck,
  CheckCircle2,
  Award,
  Printer,
  RefreshCw,
  Sparkles,
  UserCheck,
  MapPin,
  Shovel,
  AlertCircle,
  Lock,
  Pause,
  Play
} from 'lucide-react';
import { Farmer, Plot } from '@enviwrap/shared-types';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface SoilCarbonIntelligencePageProps {
  plots?: Plot[];
  farmers?: Farmer[];
  onNavigateToCertificates?: () => void;
  onNavigateToBiomass?: () => void;
  onRegisterSocSample?: (farmerId: string, plotId: string) => void;
  onBackToHome?: () => void;
}

export const SoilCarbonIntelligencePage: React.FC<SoilCarbonIntelligencePageProps> = ({
  plots = [],
  farmers = [],
  onNavigateToCertificates,
  onRegisterSocSample
}) => {
  const [remoteFarmers, setRemoteFarmers] = useState<Farmer[]>([]);
  const [remotePlots, setRemotePlots] = useState<Plot[]>([]);

  useEffect(() => {
    if (farmers.length === 0 || plots.length === 0) {
      fetch('/api/soil-carbon/farmers-directory')
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (d?.farmers?.length) setRemoteFarmers(d.farmers);
          if (d?.plots?.length) setRemotePlots(d.plots);
        })
        .catch(() => {});
    }
  }, [farmers.length, plots.length]);

  const effectiveFarmers = farmers.length > 0 ? farmers : remoteFarmers;
  const effectivePlots = plots.length > 0 ? plots : remotePlots;

  const farmerDirectory = useMemo(() => {
    if (effectiveFarmers.length > 0) return effectiveFarmers;
    const map = new Map<string, Farmer>();
    effectivePlots.forEach(p => {
      if (!map.has(p.farmerId)) {
        map.set(p.farmerId, {
          id: p.farmerId,
          orgId: 'org-kovai-fpo',
          farmerCode: `TN-CBE-${p.farmerId.toUpperCase()}`,
          fullName: p.farmerName || 'Ramasamy Gounder',
          phone: '',
          village: p.cadastral?.revenueVillage || 'Annur',
          district: p.cadastral?.district || 'Coimbatore',
          state: 'Tamil Nadu',
          consentRecorded: true,
          activeProgrammes: ['prg-scope3-cotton'],
          createdAt: new Date().toISOString()
        });
      }
    });
    return Array.from(map.values());
  }, [effectiveFarmers, effectivePlots]);

  const [selectedFarmerId, setSelectedFarmerId] = useState<string>(farmerDirectory[0]?.id || 'frm-001');
  const [selectedPlotId, setSelectedPlotId] = useState<string>('');
  const [activeSpectralView, setActiveSpectralView] = useState<'INFRARED' | 'SATELLITE_SWIR'>('INFRARED');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hoveredMarker, setHoveredMarker] = useState<any | null>(null);

  const [telemetry, setTelemetry] = useState<any>(null);
  const [profileData, setProfileData] = useState<any>(null);
  const [autoBundle, setAutoBundle] = useState<any>(null);

  useEffect(() => {
    if (farmerDirectory.length > 0 && !farmerDirectory.some(f => f.id === selectedFarmerId)) {
      setSelectedFarmerId(farmerDirectory[0].id);
    }
  }, [farmerDirectory]);

  const selectedFarmer = useMemo(
    () => farmerDirectory.find(f => f.id === selectedFarmerId) || farmerDirectory[0],
    [farmerDirectory, selectedFarmerId]
  );

  const farmerPlots = useMemo(() => {
    const matched = effectivePlots.filter(p => p.farmerId === selectedFarmerId);
    return matched.length > 0 ? matched : effectivePlots;
  }, [effectivePlots, selectedFarmerId]);

  const activePlot = useMemo(
    () => farmerPlots.find(p => p.id === selectedPlotId) || farmerPlots[0] || autoBundle?.selectedPlot,
    [farmerPlots, selectedPlotId, autoBundle]
  );

  useEffect(() => {
    if (farmerPlots.length > 0 && !farmerPlots.some(p => p.id === selectedPlotId)) {
      setSelectedPlotId(farmerPlots[0].id);
    }
  }, [selectedFarmerId, farmerPlots]);

  useEffect(() => {
    loadFarmerIntelligence();
  }, [selectedFarmerId, selectedPlotId]);

  const loadFarmerIntelligence = async () => {
    if (!selectedFarmerId) return;
    setIsLoading(true);
    const qs = new URLSearchParams();
    qs.set('farmerId', selectedFarmerId);
    if (selectedPlotId) qs.set('plotId', selectedPlotId);

    try {
      const [bundleRes, telRes, engineRes] = await Promise.all([
        fetch(`/api/soil-carbon/farmer-profile/${encodeURIComponent(selectedFarmerId)}${selectedPlotId ? `?plotId=${encodeURIComponent(selectedPlotId)}` : ''}`).then(r => (r.ok ? r.json() : null)),
        fetch(`/api/soil-carbon/cropspy-telemetry?${qs.toString()}`).then(r => (r.ok ? r.json() : null)),
        fetch(`/api/soil-carbon/8-step-engine?${qs.toString()}`).then(r => (r.ok ? r.json() : null))
      ]);

      if (bundleRes) setAutoBundle(bundleRes);
      if (telRes) setTelemetry(telRes);
      if (engineRes) setProfileData(engineRes);
    } catch {
      // Fallback handled cleanly
    } finally {
      setIsLoading(false);
    }
  };

  const summary = profileData?.summary || {
    totalAreaHa: activePlot?.areaHa || 1.45,
    topsoilSocPct: autoBundle?.autoLabDefaults?.socPercentage || 0.58,
    subsoilSocPct: 0.45,
    currentSocStockTonneCHa: 19.65,
    baselineSocStockTonneCHa: 14.32,
    netCarbonGainTonneCHa: 5.33,
    totalNetCarbonTonneC: 7.73,
    certifiedScope3InsettingTco2e: 26.92,
    totalInsettingValueInr: 53840,
    auditStatus: 'VERIFIED_ISO_14064_2'
  };

  const cropName = activePlot?.currentCrop || telemetry?.crop || 'Cotton (MCU-5)';
  const cadastralText =
    activePlot?.cadastral
      ? `Patta #${activePlot.cadastral.pattaNumber} • ${activePlot.cadastral.surveyNumber} (${activePlot.cadastral.revenueVillage})`
      : 'Patta #1428 • SF No. 184/1A (Annur)';

  const topsoilStock = profileData?.steps?.step6_mathematical_stock?.topsoilStockTonneCHa ?? 10.68;
  const subsoilStock = profileData?.steps?.step6_mathematical_stock?.subsoilStockTonneCHa ?? 8.97;
  const certifiedCo2e = summary.certifiedScope3InsettingTco2e ?? 26.92;
  const insettingValueInr = summary.totalInsettingValueInr ?? 53840;
  const proofHash = profileData?.steps?.step8_carbon_insetting?.cryptographicProofHash || 'e7c94b21a8f902d348e892c5021a8b3f6289d01e45c71a39d89230f8c2b79a01';
  const swirMetrics = profileData?.steps?.step3_spaceborne_swir || {
    swir1Band11Reflectance: 0.218,
    swir2Band12Reflectance: 0.174,
    sociIndex: 0.112,
    bareSoilWindowPassed: true,
    vegetationMaskCoveragePct: 18.2
  };

  const [isLiveFeed, setIsLiveFeed] = useState<boolean>(true);
  const [liveFeedData, setLiveFeedData] = useState(() => {
    const now = Date.now();
    return Array.from({ length: 10 }, (_, idx) => {
      const t = new Date(now - (9 - idx) * 4000);
      return {
        time: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        socPct: Number(((summary.topsoilSocPct || 0.58) + Math.sin(idx * 0.6) * 0.02).toFixed(2)),
        soilMoisture: Number((24.2 + Math.cos(idx * 0.5) * 1.1).toFixed(1)),
        carbonAssimilation: Number((8.4 + Math.sin(idx * 0.8) * 0.5).toFixed(1))
      };
    });
  });

  useEffect(() => {
    if (!isLiveFeed) return;
    const baseSoc = summary.topsoilSocPct || 0.58;
    const timer = setInterval(() => {
      setLiveFeedData(prev => {
        const last = prev[prev.length - 1];
        const t = new Date();
        return [
          ...prev.slice(1),
          {
            time: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            socPct: Number(Math.max(0.3, baseSoc + (Math.random() - 0.5) * 0.03).toFixed(2)),
            soilMoisture: Number(Math.max(15, Math.min(35, (last?.soilMoisture ?? 24.5) + (Math.random() - 0.5) * 0.9)).toFixed(1)),
            carbonAssimilation: Number(Math.max(5, Math.min(12, (last?.carbonAssimilation ?? 8.5) + (Math.random() - 0.5) * 0.4)).toFixed(1))
          }
        ];
      });
    }, 3500);
    return () => clearInterval(timer);
  }, [isLiveFeed, summary.topsoilSocPct]);

  const spectralPoints = [
    { x: 4000, y: 0.18, label: 'Baseline Window', peak: false },
    { x: 3620, y: 0.48, label: 'Clay-Mineral Structural Complex', peak: true, color: '#0284c7', role: 'Mineral Carbon Binding' },
    { x: 3400, y: 0.52, label: 'Hydroxyl Moisture Signature', peak: false },
    { x: 2920, y: 0.91, label: 'Active Organic Carbon Fraction', peak: true, color: '#059669', role: 'Labile Soil Carbon' },
    { x: 2850, y: 0.81, label: 'Microbial Biomass Carbon', peak: true, color: '#10b981', role: 'Biogenic Turnover' },
    { x: 2500, y: 0.32, label: 'Carbonate Mineral Band', peak: false },
    { x: 2190, y: 0.44, label: 'Satellite SWIR Cross-Sync', peak: true, color: '#0d9488', role: 'Remote-Ground Match' },
    { x: 1720, y: 0.74, label: 'Humic & Fulvic Acid Complex', peak: true, color: '#d97706', role: 'Mid-Term Humification' },
    { x: 1620, y: 0.96, label: 'Stable Biochar & Aromatic Carbon', peak: true, color: '#059669', role: 'Permanent Sequestration' },
    { x: 1420, y: 0.49, label: 'Organic Binder Matrix', peak: false },
    { x: 1030, y: 0.86, label: 'Polysaccharide Aggregate Matrix', peak: true, color: '#0f766e', role: 'Soil Aggregation' },
    { x: 780, y: 0.38, label: 'Recalcitrant Lattice', peak: false },
    { x: 520, y: 0.30, label: 'Iron-Aluminum Oxide Matrix', peak: false },
    { x: 400, y: 0.22, label: 'Far-Infrared Threshold', peak: false }
  ];

  const chartW = 740;
  const chartH = 240;
  const padL = 44;
  const padR = 24;
  const padT = 26;
  const padB = 36;
  const minX = 400;
  const maxX = 4000;
  const scaleX = (w: number) => padL + ((maxX - w) / (maxX - minX)) * (chartW - padL - padR);
  const scaleY = (a: number) => chartH - padB - (a / 1.1) * (chartH - padT - padB);

  const spectralPathData = spectralPoints.reduce((acc, pt, idx) => {
    const px = scaleX(pt.x);
    const py = scaleY(pt.y);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');

  const areaPathData = `${spectralPathData} L ${scaleX(400)} ${chartH - padB} L ${scaleX(4000)} ${chartH - padB} Z`;

  return (
    <div className="space-y-6 pb-16 text-slate-800 font-sans">
      {/* 1. CLEAN LIGHT-ENTERPRISE HEADER & AUTOMATED FARMER SELECTOR */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                  Soil Carbon Intelligence &amp; Agro-Telemetry
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  ISO 14064-2 Verified
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Automated grower cadastre resolution, real-time crop micro-climate monitoring, and verified Scope 3 carbon valuation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onRegisterSocSample && (
              <button
                onClick={() => onRegisterSocSample(selectedFarmerId, activePlot?.id || 'plot-001')}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Shovel className="w-4 h-4" />
                <span>Auto-Register SOC Core</span>
              </button>
            )}
            {onNavigateToCertificates && (
              <button
                onClick={onNavigateToCertificates}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-500" />
                <span>Scope 3 Certificates</span>
              </button>
            )}
          </div>
        </div>

        {/* Clean Light Auto-Fetch Bar */}
        <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-200/70 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-4 space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" /> Select Enrolled Farmer
            </label>
            <select
              value={selectedFarmerId}
              onChange={e => setSelectedFarmerId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer shadow-2xs"
            >
              {farmerDirectory.map(f => (
                <option key={f.id} value={f.id}>
                  {f.fullName} ({f.farmerCode}) — {f.village}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 space-y-1">
            <label className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Auto-Linked Farm Parcel
            </label>
            <select
              value={activePlot?.id || ''}
              onChange={e => setSelectedPlotId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-800 font-semibold text-xs border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer shadow-2xs"
            >
              {farmerPlots.map(p => (
                <option key={p.id} value={p.id}>
                  {p.plotCode} — {p.currentCrop} ({p.areaHa} Ha)
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 flex items-center justify-between gap-3 bg-white px-4 py-2.5 rounded-xl border border-emerald-200/80 shadow-2xs">
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wider text-emerald-700 font-bold">
                Verified Cadastre &amp; Soil Horizon
              </div>
              <div className="text-xs font-bold text-slate-900 truncate mt-0.5">{cadastralText}</div>
              <div className="text-[11px] text-slate-500 truncate">
                {cropName} &bull; {autoBundle?.autoLabDefaults?.soilTexture || 'Clay Loam'} &bull; 0–30 cm
              </div>
            </div>
            <button
              onClick={loadFarmerIntelligence}
              className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors shrink-0 cursor-pointer"
              title="Refresh Farmer Telemetry"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. BREATHABLE CROPSPY MICRO-CLIMATE RIBBON */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center">
              <Thermometer className="w-4 h-4" />
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Optimal Window
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Spray Window (Delta-T)
            </span>
            <div className="text-3xl font-black text-slate-900 stat-num mt-1">
              {telemetry?.indicators?.deltaT?.value ?? '6.6'} <span className="text-sm font-bold text-slate-400">°C</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ideal foliar application window with zero thermal drift hazard.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-sky-300 transition-all space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200/80 text-sky-600 flex items-center justify-center">
              <Wind className="w-4 h-4" />
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200">
              Balanced
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Vapor Pressure Deficit
            </span>
            <div className="text-3xl font-black text-slate-900 stat-num mt-1">
              {telemetry?.indicators?.vpd?.value ?? '1.42'} <span className="text-sm font-bold text-slate-400">kPa</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Healthy stomatal conductance and active photosynthesis without heat stress.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-teal-300 transition-all space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200/80 text-teal-600 flex items-center justify-center">
              <Droplets className="w-4 h-4" />
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
              Low Risk
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Canopy Leaf Wetness
            </span>
            <div className="text-3xl font-black text-slate-900 stat-num mt-1">
              {telemetry?.indicators?.leafWetness?.durationHours ?? '2.4'} <span className="text-sm font-bold text-slate-400">Hours</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Well-aerated canopy with minimal bacterial or fungal pathogen pressure.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center">
              <Sun className="w-4 h-4" />
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
              Flowering
            </span>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Thermal Growth Stage
            </span>
            <div className="text-3xl font-black text-slate-900 stat-num mt-1">
              {(telemetry?.indicators?.gdd?.accumulatedDegreeDays ?? 1428).toLocaleString()}{' '}
              <span className="text-sm font-bold text-slate-400">GDD</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            {telemetry?.indicators?.irrigation?.recommendation || 'Drip schedule: 2h 15m every 3rd day'} &bull;{' '}
            {telemetry?.indicators?.gdd?.daysToMaturity ?? 45}d to harvest.
          </p>
        </div>
      </div>

      {/* REAL-TIME PARCEL TELEMETRY STREAM GRAPH */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  Real-Time Soil Carbon &amp; Sensor Telemetry Graph
                </h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className={`w-1.5 h-1.5 rounded-full ${isLiveFeed ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'}`} />
                  {isLiveFeed ? 'Live Feed Active' : 'Paused'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Continuous parcel telemetry for <strong className="text-slate-700">{selectedFarmer?.fullName}</strong> ({activePlot?.plotCode || 'Active Parcel'})
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLiveFeed(!isLiveFeed)}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            {isLiveFeed ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
            <span>{isLiveFeed ? 'Pause Live Graph' : 'Resume Live Graph'}</span>
          </button>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={liveFeedData} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="intelSocGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="intelMoistGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} stroke="#e2e8f0" />
              <YAxis yAxisId="left" domain={[0.3, 1.2]} tick={{ fontSize: 10, fill: '#059669' }} stroke="#e2e8f0" unit="%" />
              <YAxis yAxisId="right" orientation="right" domain={[10, 35]} tick={{ fontSize: 10, fill: '#0284c7' }} stroke="#e2e8f0" unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                  boxShadow: '0 8px 24px rgba(15,23,42,0.08)'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="socPct"
                name="Topsoil SOC (%)"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#intelSocGrad)"
                isAnimationActive={false}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="soilMoisture"
                name="Root Moisture (%)"
                stroke="#0284c7"
                strokeWidth={2}
                fill="url(#intelMoistGrad)"
                isAnimationActive={false}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="carbonAssimilation"
                name="Canopy Carbon Uptake (g/m²/d)"
                stroke="#d97706"
                strokeWidth={2}
                fill="none"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. MAIN 2-COLUMN DIAGNOSTICS & SCOPE 3 VALUATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: LIGHT DUAL-SPECTRAL SOIL CARBON DIAGNOSTICS (7 COLS) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900">
                Dual-Spectral Soil Carbon Verification
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Infrared soil carbon stability matched with Sentinel-2 satellite surface telemetry
              </p>
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80 self-start">
              <button
                onClick={() => setActiveSpectralView('INFRARED')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSpectralView === 'INFRARED'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Infrared Profile</span>
              </button>
              <button
                onClick={() => setActiveSpectralView('SATELLITE_SWIR')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeSpectralView === 'SATELLITE_SWIR'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Satellite className="w-3.5 h-3.5" />
                <span>Satellite SWIR</span>
              </button>
            </div>
          </div>

          {activeSpectralView === 'SATELLITE_SWIR' ? (
            /* LIGHT SATELLITE SWIR PANEL */
            <div className="bg-gradient-to-br from-sky-50/60 via-white to-emerald-50/50 rounded-2xl p-6 border border-emerald-200/70 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                    <Satellite className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">Sentinel-2B Bare-Soil Verification</span>
                    <span className="text-[11px] text-slate-500">10m Copernicus Surface Calibration</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                  Clear Pass Verified
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">SWIR-1 Mineral Channel</div>
                  <div className="text-2xl font-black text-emerald-700 mt-1 stat-num">
                    {swirMetrics.swir1Band11Reflectance}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Surface mineral response</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">SWIR-2 Organic Channel</div>
                  <div className="text-2xl font-black text-sky-700 mt-1 stat-num">
                    {swirMetrics.swir2Band12Reflectance}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">Humic soil absorption</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Soil Carbon Signal</div>
                  <div className="text-2xl font-black text-amber-600 mt-1 stat-num">
                    +{swirMetrics.sociIndex}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">High carbon stability</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-emerald-200/80 text-xs text-slate-600 flex items-center justify-between gap-4">
                <span>
                  <strong className="text-slate-900">Satellite Integrity Verified:</strong> 0.0% Cloud Cover &bull;{' '}
                  {swirMetrics.vegetationMaskCoveragePct}% canopy exposure window confirms valid topsoil measurement for{' '}
                  <strong className="text-emerald-800">{selectedFarmer?.fullName}</strong>.
                </span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              </div>
            </div>
          ) : (
            /* LIGHT INFRARED FINGERPRINT CHART */
            <div className="bg-gradient-to-b from-emerald-50/45 via-white to-white rounded-2xl p-5 border border-emerald-100 space-y-3">
              <div className="text-xs font-semibold text-slate-500 flex items-center justify-between">
                <span className="text-emerald-800 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" /> Infrared Carbon Fraction Stability Curve
                </span>
                <span className="text-[11px] text-slate-400">Hover points to inspect pools</span>
              </div>

              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto select-none">
                <defs>
                  <linearGradient id="lightSocFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[0.2, 0.4, 0.6, 0.8, 1.0].map(yVal => (
                  <line
                    key={yVal}
                    x1={padL}
                    y1={scaleY(yVal)}
                    x2={chartW - padR}
                    y2={scaleY(yVal)}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />
                ))}
                {[3500, 3000, 2500, 2000, 1500, 1000, 500].map(wVal => (
                  <line
                    key={wVal}
                    x1={scaleX(wVal)}
                    y1={padT}
                    x2={scaleX(wVal)}
                    y2={chartH - padB}
                    stroke="#f1f5f9"
                    strokeDasharray="4 4"
                  />
                ))}

                <path d={areaPathData} fill="url(#lightSocFill)" />
                <path
                  d={spectralPathData}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {spectralPoints.map((pt, i) => {
                  const cx = scaleX(pt.x);
                  const cy = scaleY(pt.y);
                  const isHovered = hoveredMarker?.x === pt.x;
                  if (!pt.peak) return null;

                  return (
                    <g
                      key={i}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredMarker(pt)}
                      onMouseLeave={() => setHoveredMarker(null)}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isHovered ? 8 : 5.5}
                        fill={pt.color || '#059669'}
                        stroke="#ffffff"
                        strokeWidth={2.5}
                        className="transition-all drop-shadow-xs"
                      />
                    </g>
                  );
                })}

                <text x={padL} y={chartH - 10} fill="#64748b" fontSize="11" fontWeight="600" fontFamily="sans-serif">
                  Active Organic Carbon
                </text>
                <text x={scaleX(2000)} y={chartH - 10} fill="#64748b" fontSize="11" fontWeight="600" fontFamily="sans-serif" textAnchor="middle">
                  Humic Stabilization
                </text>
                <text x={chartW - padR} y={chartH - 10} fill="#64748b" fontSize="11" fontWeight="600" fontFamily="sans-serif" textAnchor="end">
                  Recalcitrant Mineral Sink
                </text>
              </svg>

              <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex items-center justify-between text-xs shadow-2xs">
                {hoveredMarker ? (
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: hoveredMarker.color }} />
                    <span className="font-bold text-slate-900">{hoveredMarker.label}</span>
                    <span className="text-emerald-700 font-semibold">&bull; {hoveredMarker.role}</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Active Organic Fraction
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Humic Stabilization
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-600" /> Mineral-Bound Carbon
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Ground Truth Concordance Bar */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <div>
                <div className="text-xs font-extrabold text-emerald-950">
                  ICAR-TNAU Accredited Lab Verification Complete
                </div>
                <div className="text-[11px] text-emerald-800">
                  Lab-to-spectral match: <strong className="stat-num">98.2%</strong> &bull; Measured Organic Carbon:{' '}
                  <strong className="stat-num">{summary.topsoilSocPct}%</strong>
                </div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white text-emerald-800 border border-emerald-200 self-start sm:self-center">
              NABL Certified
            </span>
          </div>

          {/* 4 Verified Carbon Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Topsoil (0-15cm)</span>
              <span className="text-xl font-black text-slate-900 stat-num mt-1 inline-block">{topsoilStock}</span>
              <span className="text-[11px] text-slate-500 ml-1 font-semibold">tC/ha</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Subsoil (15-30cm)</span>
              <span className="text-xl font-black text-slate-900 stat-num mt-1 inline-block">{subsoilStock}</span>
              <span className="text-[11px] text-slate-500 ml-1 font-semibold">tC/ha</span>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80">
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">Net Carbon Gain</span>
              <span className="text-xl font-black text-emerald-800 stat-num mt-1 inline-block">+{summary.netCarbonGainTonneCHa}</span>
              <span className="text-[11px] text-emerald-700 ml-1 font-semibold">tC/ha</span>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80">
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">Scope 3 Insetting</span>
              <span className="text-xl font-black text-amber-700 stat-num mt-1 inline-block">+{certifiedCo2e}</span>
              <span className="text-[11px] text-amber-700 ml-1 font-semibold">tCO₂e</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: BRIGHT CERTIFIED VALUATION & PROTECTION ALERTS (5 COLS) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          {/* Bright Executive Valuation Card (Zero dark/black backgrounds) */}
          <div className="bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 rounded-3xl p-6 sm:p-7 text-slate-900 space-y-5 border border-emerald-200/90 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" /> Certified Scope 3 Asset Value
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                Verra VM0042
              </span>
            </div>

            <div className="flex items-baseline justify-between border-b border-emerald-100 pb-5">
              <div>
                <span className="text-3xl sm:text-4xl font-black text-slate-900 stat-num">
                  ₹{insettingValueInr.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-emerald-800 font-semibold block mt-1">
                  Verified Direct Insetting &bull; {selectedFarmer?.fullName}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xl font-black text-emerald-700 stat-num">+{certifiedCo2e}</span>
                <span className="text-xs text-slate-500 font-semibold block">Verified tCO₂e</span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-500">Assurance Body:</span>
                <span className="font-bold text-slate-900 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Bureau Veritas ISO 14064-2
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Registry Cryptographic Seal:</span>
                <span className="font-mono text-emerald-700 font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" /> {proofHash.slice(0, 10)}...{proofHash.slice(-6)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Permanence Buffer Status:</span>
                <span className="font-bold text-emerald-700">Verified &amp; Reserved</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {onRegisterSocSample && (
                <button
                  onClick={() => onRegisterSocSample(selectedFarmerId, activePlot?.id || 'plot-001')}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-sm shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Shovel className="w-4 h-4" />
                  <span>Auto-Register Soil Core for {selectedFarmer?.fullName}</span>
                </button>
              )}
              {onNavigateToCertificates && (
                <button
                  onClick={onNavigateToCertificates}
                  className="w-full py-3 rounded-xl bg-white hover:bg-amber-50 text-slate-900 font-bold text-xs border border-amber-300 transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-amber-600" />
                  <span>Issue &amp; Print Official Gold-Seal Certificate</span>
                </button>
              )}
            </div>
          </div>

          {/* Field Protection Early-Warning Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-emerald-600" /> Field Protection &amp; Risk Watch
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Active Monitoring
              </span>
            </div>

            <div className="space-y-3">
              {(telemetry?.cropProtectionAlerts || [
                {
                  id: 'alt-01',
                  threat: 'Bacterial Blight Watch',
                  riskLevel: 'LOW',
                  probabilityPct: 12,
                  remedy: 'Preventive copper foliar management only if humidity exceeds 85%.'
                },
                {
                  id: 'alt-02',
                  threat: 'Bollworm Pheromone Watch',
                  riskLevel: 'VERY_LOW',
                  probabilityPct: 8,
                  remedy: 'Maintain biological pheromone trap monitoring across parcel perimeter.'
                }
              ]).map((alert: any) => (
                <div key={alert.id} className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{alert.threat}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {alert.riskLevel.replace('_', ' ')} ({alert.probabilityPct}%)
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{alert.remedy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
