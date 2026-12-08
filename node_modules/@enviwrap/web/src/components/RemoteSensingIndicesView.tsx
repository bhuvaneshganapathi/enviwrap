import React, { useState } from 'react';
import {
  Satellite,
  Leaf,
  Droplets,
  Thermometer,
  Sparkles,
  Sliders,
  RefreshCw,
  Info,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Activity,
  Layers,
  BarChart3
} from 'lucide-react';
import {
  MultispectralBands,
  AllRemoteSensingIndices,
  calculateAllRemoteSensingIndices
} from '@enviwrap/shared-types';

interface RemoteSensingIndicesViewProps {
  plotCode?: string;
  farmerName?: string;
  initialBands?: MultispectralBands;
  onOpenGroundComparison?: () => void;
}

export const RemoteSensingIndicesView: React.FC<RemoteSensingIndicesViewProps> = ({
  plotCode = 'PLT-CBE-KIN-01',
  farmerName = 'Ramasamy Gounder',
  initialBands,
  onOpenGroundComparison
}) => {
  const [bands, setBands] = useState<MultispectralBands>(
    initialBands || {
      blue: 0.042,
      green: 0.078,
      red: 0.065,
      redEdge1: 0.125,
      redEdge2: 0.245,
      redEdge3: 0.320,
      nir: 0.410,
      redEdge4: 0.425,
      swir1: 0.185,
      swir2: 0.095,
      canopyTempC: 30.2,
      tempWetC: 24.5,
      tempDryC: 37.0,
      vci: 0.74,
      tci: 0.68
    }
  );

  const [activeCategory, setActiveCategory] = useState<'ALL' | 'VEGETATION' | 'CHLOROPHYLL' | 'MOISTURE_WATER' | 'DROUGHT_HEALTH'>('ALL');
  const [showBandControls, setShowBandControls] = useState<boolean>(false);

  // Compute all 14 indices in real time using the formulas from the reference chart
  const indices: AllRemoteSensingIndices = calculateAllRemoteSensingIndices(bands);

  const indexList = [
    { num: 1, ...indices.ndvi },
    { num: 2, ...indices.evi },
    { num: 3, ...indices.savi },
    { num: 4, ...indices.msavi },
    { num: 5, ...indices.gndvi },
    { num: 6, ...indices.ndre },
    { num: 7, ...indices.ciGreen },
    { num: 8, ...indices.ciRedEdge },
    { num: 9, ...indices.mtci },
    { num: 10, ...indices.mcari },
    { num: 11, ...indices.ndmi },
    { num: 12, ...indices.msi },
    { num: 13, ...indices.cwsi },
    { num: 14, ...indices.vhi }
  ];

  const filtered = activeCategory === 'ALL'
    ? indexList
    : indexList.filter(item => item.category === activeCategory);

  const updateBand = (key: keyof MultispectralBands, val: number) => {
    setBands(prev => ({ ...prev, [key]: val }));
  };

  const resetBands = () => {
    setBands({
      blue: 0.042,
      green: 0.078,
      red: 0.065,
      redEdge1: 0.125,
      redEdge2: 0.245,
      redEdge3: 0.320,
      nir: 0.410,
      redEdge4: 0.425,
      swir1: 0.185,
      swir2: 0.095,
      canopyTempC: 30.2,
      tempWetC: 24.5,
      tempDryC: 37.0,
      vci: 0.74,
      tci: 0.68
    });
  };

  // Presets for testing different field situations
  const applyPreset = (type: 'HEALTHY' | 'WATER_STRESSED' | 'NITROGEN_DEFICIENT') => {
    if (type === 'HEALTHY') {
      setBands({
        blue: 0.035,
        green: 0.085,
        red: 0.045,
        redEdge1: 0.155,
        redEdge2: 0.295,
        redEdge3: 0.380,
        nir: 0.490,
        redEdge4: 0.505,
        swir1: 0.145,
        swir2: 0.075,
        canopyTempC: 27.5,
        tempWetC: 24.0,
        tempDryC: 37.0,
        vci: 0.88,
        tci: 0.82
      });
    } else if (type === 'WATER_STRESSED') {
      setBands({
        blue: 0.055,
        green: 0.070,
        red: 0.095,
        redEdge1: 0.110,
        redEdge2: 0.190,
        redEdge3: 0.260,
        nir: 0.310,
        redEdge4: 0.320,
        swir1: 0.260, // elevated SWIR
        swir2: 0.160,
        canopyTempC: 34.8, // high canopy temp
        tempWetC: 24.0,
        tempDryC: 36.0,
        vci: 0.42,
        tci: 0.35
      });
    } else if (type === 'NITROGEN_DEFICIENT') {
      setBands({
        blue: 0.050,
        green: 0.092, // pale yellow-green reflectance
        red: 0.085,
        redEdge1: 0.098, // depressed red-edge
        redEdge2: 0.180,
        redEdge3: 0.250,
        nir: 0.340,
        redEdge4: 0.350,
        swir1: 0.190,
        swir2: 0.100,
        canopyTempC: 30.5,
        tempWetC: 24.0,
        tempDryC: 36.5,
        vci: 0.55,
        tci: 0.60
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Banner Header */}
      <div className="bg-gradient-to-r from-emerald-50 via-white to-sky-50 text-slate-900 rounded-3xl p-6 sm:p-8 shadow-xs border border-emerald-200/80 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-200/25 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200">
                <Satellite className="w-5 h-5 text-emerald-700" />
              </span>
              <span className="text-xs font-mono tracking-widest text-emerald-800 uppercase font-bold">
                Copernicus Sentinel-2 • 10m Multispectral Constellation
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Agricultural Remote Sensing Indices
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              Monitoring vegetation density, chlorophyll nutrition, canopy moisture, and drought thermal regulation across 14 accredited satellite indicators for parcel <span className="text-emerald-700 font-bold font-mono">{plotCode}</span> ({farmerName}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onOpenGroundComparison && (
              <button
                onClick={onOpenGroundComparison}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 shadow-sm transition-all cursor-pointer font-sans"
              >
                <span>Compare with Ground Truth</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Field Scenario Condition Filters */}
        <div className="relative z-10 mt-6 pt-5 border-t border-emerald-100 flex flex-wrap items-center gap-2.5 text-xs">
          <span className="text-slate-500 text-[11px] font-semibold">Canopy Benchmark Profiles:</span>
          <button
            onClick={() => applyPreset('HEALTHY')}
            className="px-3 py-1 rounded-lg bg-emerald-100/80 hover:bg-emerald-200/80 text-emerald-900 border border-emerald-200 text-[11px] font-semibold transition-colors cursor-pointer"
          >
            ✓ Healthy &amp; Irrigated Canopy
          </button>
          <button
            onClick={() => applyPreset('WATER_STRESSED')}
            className="px-3 py-1 rounded-lg bg-amber-100/80 hover:bg-amber-200/80 text-amber-900 border border-amber-200 text-[11px] font-semibold transition-colors cursor-pointer"
          >
            ⚠ Moisture Deficit / Thermal Stress
          </button>
          <button
            onClick={() => applyPreset('NITROGEN_DEFICIENT')}
            className="px-3 py-1 rounded-lg bg-purple-100/80 hover:bg-purple-200/80 text-purple-900 border border-purple-200 text-[11px] font-semibold transition-colors cursor-pointer"
          >
            ⚡ Nitrogen Chlorosis Watch
          </button>
          <button
            onClick={resetBands}
            className="px-3 py-1 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[11px] font-semibold flex items-center gap-1 transition-colors ml-auto cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Active Telemetry</span>
          </button>
        </div>
      </div>

      {/* Multispectral Band Reflectance Controls (Expandable) */}
      {showBandControls && (
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-600" />
                <span>Sentinel-2 Level-2A Bottom-of-Atmosphere (BOA) Reflectance Bands</span>
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Adjust surface reflectance values (0.0 to 1.0) and thermal parameters to test calculation responsiveness.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-blue-700 block mb-1">Band 2 (Blue 490nm)</span>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                <span>{bands.blue.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.25"
                step="0.005"
                value={bands.blue}
                onChange={e => updateBand('blue', parseFloat(e.target.value))}
                className="w-full accent-blue-600 mt-2"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-emerald-700 block mb-1">Band 3 (Green 560nm)</span>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                <span>{bands.green.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.25"
                step="0.005"
                value={bands.green}
                onChange={e => updateBand('green', parseFloat(e.target.value))}
                className="w-full accent-emerald-600 mt-2"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-red-700 block mb-1">Band 4 (Red 665nm)</span>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                <span>{bands.red.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.30"
                step="0.005"
                value={bands.red}
                onChange={e => updateBand('red', parseFloat(e.target.value))}
                className="w-full accent-red-600 mt-2"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-purple-700 block mb-1">Band 5 (RedEdge1 705nm)</span>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                <span>{bands.redEdge1.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.40"
                step="0.005"
                value={bands.redEdge1}
                onChange={e => updateBand('redEdge1', parseFloat(e.target.value))}
                className="w-full accent-purple-600 mt-2"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-emerald-800 block mb-1">Band 8 (NIR 842nm)</span>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                <span>{bands.nir.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.75"
                step="0.005"
                value={bands.nir}
                onChange={e => updateBand('nir', parseFloat(e.target.value))}
                className="w-full accent-emerald-700 mt-2"
              />
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-amber-700 block mb-1">Band 11 (SWIR1 1610nm)</span>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                <span>{bands.swir1.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.45"
                step="0.005"
                value={bands.swir1}
                onChange={e => updateBand('swir1', parseFloat(e.target.value))}
                className="w-full accent-amber-600 mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveCategory('ALL')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
            activeCategory === 'ALL'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          All 14 Indices
        </button>
        <button
          onClick={() => setActiveCategory('VEGETATION')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
            activeCategory === 'VEGETATION'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Vegetation Density (NDVI, EVI, SAVI, MSAVI)
        </button>
        <button
          onClick={() => setActiveCategory('CHLOROPHYLL')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
            activeCategory === 'CHLOROPHYLL'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Chlorophyll & Nitrogen (GNDVI, NDRE, CI, MTCI, MCARI)
        </button>
        <button
          onClick={() => setActiveCategory('MOISTURE_WATER')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
            activeCategory === 'MOISTURE_WATER'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Moisture & Water Stress (NDMI, MSI, CWSI)
        </button>
        <button
          onClick={() => setActiveCategory('DROUGHT_HEALTH')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
            activeCategory === 'DROUGHT_HEALTH'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Drought & Health (VHI)
        </button>
      </div>

      {/* 14-Index Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(item => {
          const isOptimal = item.status === 'OPTIMAL';
          const isModerate = item.status === 'MODERATE';
          const isStressed = item.status === 'STRESSED';

          return (
            <div
              key={item.code}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md hover:border-emerald-500 transition-all duration-200 p-4 flex flex-col justify-between space-y-3"
            >
              {/* Top Row: Code, Number, Status Badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-mono text-xs font-bold flex items-center justify-center border border-emerald-200">
                    {item.num}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base leading-tight">
                      {item.code}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium block leading-tight">
                      {item.name}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    isOptimal
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : isModerate
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {/* Value & Field Reading Box */}
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-1.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Satellite Reading
                  </span>
                  <span className="font-mono text-xl font-bold text-slate-900">
                    {item.value}
                  </span>
                </div>

                <div className="pt-1.5 border-t border-slate-200 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium">Category:</span>
                  <span className="text-slate-700 font-semibold bg-white px-2 py-0.5 rounded border border-slate-200">
                    {item.category.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Application & Interpretation */}
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-[11px] leading-snug">{item.application}</span>
                </div>

                <p className="text-[10px] text-slate-500 italic bg-slate-50 px-2 py-1 rounded border border-slate-100">
                  {item.interpretation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
