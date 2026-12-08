import React, { useState } from 'react';
import {
  X,
  TestTube,
  Droplets,
  Sprout,
  Save,
  CheckCircle2,
  Calendar,
  Layers,
  Activity,
  AlertCircle
} from 'lucide-react';
import { LandTestReport, Plot } from '@enviwrap/shared-types';

interface LandTestReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: any) => Promise<void> | void;
  plots: Plot[];
  farmerName?: string;
  farmerId?: string;
}

export const LandTestReportModal: React.FC<LandTestReportModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  plots,
  farmerName = 'Ramasamy Gounder',
  farmerId = 'frm-001'
}) => {
  const [selectedPlotId, setSelectedPlotId] = useState<string>(plots[0]?.id || 'plot-001');

  // Active step tab in the report modal: SOIL | WATER | CROP_YIELD
  const [activeTab, setActiveTab] = useState<'SOIL' | 'WATER' | 'CROP_YIELD'>('SOIL');

  // Soil Form State
  const [nitrogenKgHa, setNitrogenKgHa] = useState<number>(220);
  const [phosphorusKgHa, setPhosphorusKgHa] = useState<number>(28);
  const [potassiumKgHa, setPotassiumKgHa] = useState<number>(180);
  const [ph, setPh] = useState<number>(7.2);
  const [electricalConductivityDsM, setEc] = useState<number>(0.42);
  const [organicCarbonPct, setSoc] = useState<number>(0.58);
  const [bulkDensityGcm3, setBulkDensity] = useState<number>(1.26);
  const [soilMoisturePct, setSoilMoisture] = useState<number>(19.5);
  const [soilTexture, setSoilTexture] = useState<string>('BLACK_COTTON');
  const [samplingDepthCm, setSamplingDepth] = useState<number>(15);

  // Water & Irrigation Form State
  const [waterSource, setWaterSource] = useState<string>('BOREWELL');
  const [irrigationMethod, setIrrigationMethod] = useState<string>('DRIP');
  const [frequencyDays, setFrequencyDays] = useState<number>(4);
  const [waterPh, setWaterPh] = useState<number>(7.4);
  const [salinityPpm, setSalinityPpm] = useState<number>(390);
  const [waterTableDepthM, setWaterTableDepth] = useState<number>(24.0);
  const [flowRateM3Hr, setFlowRate] = useState<number>(12.0);
  const [lastIrrigatedDate, setLastIrrigatedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Crop & Yield Form State
  const [cropName, setCropName] = useState<string>('Cotton (MCU-5)');
  const [variety, setVariety] = useState<string>('RCH-659 Bt Cotton');
  const [sowingDate, setSowingDate] = useState<string>('2026-06-15');
  const [growthStage, setGrowthStage] = useState<string>('FLOWERING_BOLL');
  const [historicalYieldQtlAcre, setHistoricalYield] = useState<number>(10.5);
  const [expectedYieldQtlAcre, setExpectedYield] = useState<number>(12.0);
  const [fertilizerAppliedNotes, setFertilizerNotes] = useState<string>('Basal DAP 50 kg + Top-dressed Urea 40 kg with bio-slurry');
  const [observedPestPressure, setPestPressure] = useState<string>('LOW');
  const [fieldNotes, setFieldNotes] = useState<string>('Standard Kharif inspection. Normal crop stand with active flowering.');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const payload = {
        plotId: selectedPlotId,
        farmerId,
        soil: {
          nitrogenKgHa: Number(nitrogenKgHa),
          phosphorusKgHa: Number(phosphorusKgHa),
          potassiumKgHa: Number(potassiumKgHa),
          ph: Number(ph),
          electricalConductivityDsM: Number(electricalConductivityDsM),
          organicCarbonPct: Number(organicCarbonPct),
          bulkDensityGcm3: Number(bulkDensityGcm3),
          soilMoisturePct: Number(soilMoisturePct),
          soilTexture,
          samplingDepthCm: Number(samplingDepthCm)
        },
        waterIrrigation: {
          source: waterSource,
          method: irrigationMethod,
          frequencyDays: Number(frequencyDays),
          waterPh: Number(waterPh),
          salinityPpm: Number(salinityPpm),
          waterTableDepthM: Number(waterTableDepthM),
          flowRateM3Hr: Number(flowRateM3Hr),
          lastIrrigatedDate
        },
        cropYield: {
          cropName,
          variety,
          sowingDate,
          growthStage,
          historicalYieldQtlAcre: Number(historicalYieldQtlAcre),
          expectedYieldQtlAcre: Number(expectedYieldQtlAcre),
          fertilizerAppliedNotes,
          observedPestPressure
        },
        fieldNotes
      };

      await onSubmit(payload);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-emerald-100/80 text-emerald-800 border border-emerald-200/80">
              <TestTube className="w-5 h-5 text-emerald-700" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Record Manual Ground-Truth Land Test Report
              </h3>
              <p className="text-xs text-slate-500">
                Ground laboratory & field testing for Soil, Water/Irrigation, and Crop Yield (Farmer: {farmerName})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Plot Selector & Step Navigation */}
        <div className="px-6 pt-4 pb-2 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-500">Target Parcel:</label>
            <select
              value={selectedPlotId}
              onChange={e => setSelectedPlotId(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {plots.map(p => (
                <option key={p.id} value={p.id}>
                  {p.plotCode} — {p.currentCrop || 'Plot'} ({p.areaHa} Ha)
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('SOIL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'SOIL'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <TestTube className="w-3.5 h-3.5" />
              <span>1. Soil Chemistry & SOC</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('WATER')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'WATER'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Droplets className="w-3.5 h-3.5" />
              <span>2. Water & Irrigation</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('CROP_YIELD')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'CROP_YIELD'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Sprout className="w-3.5 h-3.5" />
              <span>3. Crop Stage & Yield</span>
            </button>
          </div>
        </div>

        {/* Tab Forms */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* TAB 1: SOIL TEST */}
          {activeTab === 'SOIL' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Soil Fertility & Physical Parameters (ICAR/TNAU Standard)
                </span>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">
                  Lab / Digital Soil Kit Test
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Available Nitrogen (N)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={nitrogenKgHa}
                      onChange={e => setNitrogenKgHa(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">kg/ha</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Phosphorus (P₂O₅)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={phosphorusKgHa}
                      onChange={e => setPhosphorusKgHa(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">kg/ha</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Potassium (K₂O)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={potassiumKgHa}
                      onChange={e => setPotassiumKgHa(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">kg/ha</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Soil pH (1:2.5)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={ph}
                    onChange={e => setPh(parseFloat(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Electrical Cond. (EC)</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={electricalConductivityDsM}
                      onChange={e => setEc(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">dS/m</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Soil Organic Carbon (SOC)</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={organicCarbonPct}
                      onChange={e => setSoc(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">%</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Bulk Density (BD)</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      value={bulkDensityGcm3}
                      onChange={e => setBulkDensity(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">g/cm³</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Soil Moisture Content</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={soilMoisturePct}
                      onChange={e => setSoilMoisture(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Soil Texture Type</label>
                  <select
                    value={soilTexture}
                    onChange={e => setSoilTexture(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="BLACK_COTTON">Black Cotton Soil (Vertisol)</option>
                    <option value="RED_LOAM">Red Sandy Loam</option>
                    <option value="CLAY_LOAM">Clay Loam</option>
                    <option value="ALLUVIAL">Alluvial Soil</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Sampling Core Depth</label>
                  <select
                    value={samplingDepthCm}
                    onChange={e => setSamplingDepth(parseInt(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="15">0 – 15 cm (Topsoil Root Zone)</option>
                    <option value="30">0 – 30 cm (Verra VM0042 Protocol)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WATER & IRRIGATION */}
          {activeTab === 'WATER' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Water Source, Quality & Irrigation Scheduling
                </span>
                <span className="text-[11px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-semibold">
                  Hydrology & Pumping Log
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Primary Water Source</label>
                  <select
                    value={waterSource}
                    onChange={e => setWaterSource(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="BOREWELL">Deep Borewell (Aquifer)</option>
                    <option value="CANAL">Parambikulam-Aliyar Canal</option>
                    <option value="OPEN_WELL">Open Dug Well</option>
                    <option value="FARM_POND">Rainwater Farm Pond</option>
                    <option value="RAINFED">Purely Rainfed</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Irrigation Method</label>
                  <select
                    value={irrigationMethod}
                    onChange={e => setIrrigationMethod(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="DRIP">Inline Micro-Drip System</option>
                    <option value="ALTERNATE_WETTING_DRYING">AWD (Alternate Wetting & Drying)</option>
                    <option value="SPRINKLER">Overhead Micro-Sprinkler</option>
                    <option value="FURROW">Furrow & Ridge</option>
                    <option value="FLOOD">Traditional Flood</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Irrigation Frequency</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={frequencyDays}
                      onChange={e => setFrequencyDays(parseInt(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">every days</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Irrigation Water pH</label>
                  <input
                    type="number"
                    step="0.1"
                    value={waterPh}
                    onChange={e => setWaterPh(parseFloat(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Water Salinity (TDS)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={salinityPpm}
                      onChange={e => setSalinityPpm(parseInt(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">ppm</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Water Table Depth</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.5"
                      value={waterTableDepthM}
                      onChange={e => setWaterTableDepth(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">meters</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Pump Discharge / Flow Rate</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.5"
                      value={flowRateM3Hr}
                      onChange={e => setFlowRate(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">m³/hr</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Last Irrigated Date</label>
                  <input
                    type="date"
                    value={lastIrrigatedDate}
                    onChange={e => setLastIrrigatedDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CROP & YIELD */}
          {activeTab === 'CROP_YIELD' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Crop Phenology & Productivity Forecast
                </span>
                <span className="text-[11px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-semibold">
                  Field Agronomy
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Crop Name</label>
                  <input
                    type="text"
                    value={cropName}
                    onChange={e => setCropName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Cultivar / Hybrid Variety</label>
                  <input
                    type="text"
                    value={variety}
                    onChange={e => setVariety(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Phenological Growth Stage</label>
                  <select
                    value={growthStage}
                    onChange={e => setGrowthStage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="GERMINATION">Germination / Emergence</option>
                    <option value="VEGETATIVE">Vegetative Canopy Growth</option>
                    <option value="FLOWERING_BOLL">Flowering & Square / Boll Formation</option>
                    <option value="GRAIN_FILLING">Grain / Pod Filling</option>
                    <option value="MATURITY">Maturity / Senescence</option>
                    <option value="HARVEST_READY">Harvest Ready</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Historical Average Yield</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.5"
                      value={historicalYieldQtlAcre}
                      onChange={e => setHistoricalYield(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">Qtl/Acre</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Expected Harvest Yield</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.5"
                      value={expectedYieldQtlAcre}
                      onChange={e => setExpectedYield(parseFloat(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                    />
                    <span className="absolute right-2.5 top-2 text-[10px] text-slate-400">Qtl/Acre</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Observed Pest Pressure</label>
                  <select
                    value={observedPestPressure}
                    onChange={e => setPestPressure(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="NONE">None / Free of Pest</option>
                    <option value="LOW">Low (Below Economic Threshold)</option>
                    <option value="MODERATE">Moderate (Thrips / Whitefly spots)</option>
                    <option value="HIGH">High (Action Required)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Nutrient & Fertilizer Input Logs</label>
                <input
                  type="text"
                  value={fertilizerAppliedNotes}
                  onChange={e => setFertilizerNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                  placeholder="e.g. Basal DAP 50 kg + Top-dressed Urea 40 kg"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Field Observations & Notes</label>
                <textarea
                  rows={2}
                  value={fieldNotes}
                  onChange={e => setFieldNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800"
                  placeholder="Field notes or abnormal symptoms..."
                />
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {activeTab !== 'SOIL' && (
                <button
                  type="button"
                  onClick={() => setActiveTab(activeTab === 'CROP_YIELD' ? 'WATER' : 'SOIL')}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  ← Previous
                </button>
              )}
              {activeTab !== 'CROP_YIELD' && (
                <button
                  type="button"
                  onClick={() => setActiveTab(activeTab === 'SOIL' ? 'WATER' : 'CROP_YIELD')}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-colors"
                >
                  Next Step →
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 shadow-sm transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Saving...' : 'Submit Ground Test & Run Satellite Comparison'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
