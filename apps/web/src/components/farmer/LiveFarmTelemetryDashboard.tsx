import React, { useState, useEffect } from 'react';
import {
  Radio,
  Satellite,
  Droplets,
  Thermometer,
  Wind,
  Sun,
  Activity,
  Award,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Clock,
  Sparkles,
  MapPin,
  Compass
} from 'lucide-react';
import { Plot } from '@enviwrap/shared-types';

interface LiveFarmTelemetryDashboardProps {
  selectedPlot: Plot;
  farmerName: string;
  onOpenSatelliteConsole?: () => void;
  onOpenPattaChitta?: () => void;
}

export const LiveFarmTelemetryDashboard: React.FC<LiveFarmTelemetryDashboardProps> = ({
  selectedPlot,
  farmerName,
  onOpenSatelliteConsole,
  onOpenPattaChitta
}) => {
  // Live ticking orbit countdown to next Sentinel-2 pass
  const [secondsToNextPass, setSecondsToNextPass] = useState(11645); // ~3 hrs 14 mins
  const [carbonAccrual, setCarbonAccrual] = useState(18.4205);
  const [soilMoistureLive, setSoilMoistureLive] = useState(24.2);
  const [lastHeartbeat, setLastHeartbeat] = useState(new Date().toLocaleTimeString());
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);

  // Tick timers
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      setSecondsToNextPass(prev => (prev > 0 ? prev - 1 : 172800)); // Reset to 48h after pass
      // Micro-increment carbon accrual to simulate live sequestration
      setCarbonAccrual(prev => +(prev + 0.00002).toFixed(5));
      // Subtle natural fluctuations in live soil moisture sensor
      setSoilMoistureLive(prev => +(24.2 + (Math.sin(Date.now() / 15000) * 0.4)).toFixed(1));
      setLastHeartbeat(new Date().toLocaleTimeString());
    }, 1500);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  const hours = Math.floor(secondsToNextPass / 3600);
  const minutes = Math.floor((secondsToNextPass % 3600) / 60);
  const seconds = secondsToNextPass % 60;
  const countdownFormatted = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  // 7-day remote sensing satellite index time-series
  const historicalPasses = [
    { date: 'Aug 04', ndvi: 0.62, ndmi: 0.38, evi: 0.54 },
    { date: 'Aug 09', ndvi: 0.67, ndmi: 0.41, evi: 0.58 },
    { date: 'Aug 14', ndvi: 0.71, ndmi: 0.43, evi: 0.62 },
    { date: 'Aug 19', ndvi: 0.74, ndmi: 0.45, evi: 0.65 },
    { date: 'Aug 24', ndvi: 0.76, ndmi: 0.44, evi: 0.67 },
    { date: 'Aug 29', ndvi: 0.78, ndmi: 0.46, evi: 0.69 },
    { date: 'Sep 03 (Live)', ndvi: 0.79, ndmi: 0.47, evi: 0.70 }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Live Telemetry Control Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold text-[11px] border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>LIVE TELEMETRY STREAM</span>
              </span>
              <span className="text-slate-400 text-xs font-mono">
                Station ID: IOT-TN-CBE-ANNUR-01
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Real-Time Farm & Satellite Observation Desk
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Synchronizing ESA Sentinel-2B 10m multispectral spaceborne reflectance with on-farm soil probe telemetry across Parcel <span className="font-mono text-emerald-400 font-bold">{selectedPlot.plotCode}</span> ({farmerName}, Annur Basin).
            </p>
          </div>

          {/* Live Orbit Countdown Badge */}
          <div className="bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 shrink-0 space-y-1 min-w-[220px]">
            <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
              <span className="flex items-center gap-1">
                <Satellite className="w-3.5 h-3.5" />
                <span>Sentinel-2B Overpass</span>
              </span>
              <span className="bg-cyan-950 text-cyan-300 px-1.5 py-0.5 rounded text-[10px]">
                Orbit #429
              </span>
            </div>
            <div className="text-3xl font-mono font-black text-white tracking-wider">
              {countdownFormatted}
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>Cloud: 0.0% (Clear Sky)</span>
              <span>Sub-satellite: 10m GSD</span>
            </div>
          </div>
        </div>

        {/* Live Status Indicators */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 pt-1">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-300 font-medium">IoT Sensor Hub: Healthy</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Last Heartbeat: {lastHeartbeat}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsLiveStreaming(!isLiveStreaming)}
              className={`px-3 py-1 rounded-xl text-[11px] font-bold font-mono transition-all flex items-center gap-1 cursor-pointer ${
                isLiveStreaming
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                  : 'bg-slate-800 text-slate-400 border border-slate-700'
              }`}
            >
              <RefreshCw className={`w-3 h-3 ${isLiveStreaming ? 'animate-spin' : ''}`} />
              <span>{isLiveStreaming ? 'Live Stream Active' : 'Stream Paused'}</span>
            </button>

            {onOpenSatelliteConsole && (
              <button
                onClick={onOpenSatelliteConsole}
                className="px-3 py-1 rounded-xl bg-cyan-950 text-cyan-300 border border-cyan-800 text-[11px] font-bold font-mono hover:bg-cyan-900 transition-colors cursor-pointer"
              >
                Inspect 10m Bands
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Four Live Telemetry Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card A: Root-Zone Soil Moisture & Temp */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Root-Zone Moisture
            </span>
            <span className="p-1.5 rounded-lg bg-blue-50 text-blue-700">
              <Droplets className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-2">
              <span>{soilMoistureLive}%</span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Optimal Vigor
              </span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">
              Capacitive Probe at 15cm & 30cm depth
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Soil Temp: 28.1°C</span>
            <span>EC: 0.38 dS/m</span>
          </div>
        </div>

        {/* Card B: Live Carbon Accrual Meter */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Carbon Accrual Ticker
            </span>
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700">
              <Award className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-700 font-mono tracking-tight flex items-baseline gap-1">
              <span>+{carbonAccrual.toFixed(4)}</span>
              <span className="text-xs font-sans text-slate-500">tCO₂e</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">
              ₹{(carbonAccrual * 2000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Insetting Value
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Verra VM0042 Aligned</span>
            <span className="text-emerald-700 font-bold">+₹4.20/hr</span>
          </div>
        </div>

        {/* Card C: Microclimate & Evapotranspiration */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              On-Farm Microclimate
            </span>
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-700">
              <Sun className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-2">
              <span>31.5°C</span>
              <span className="text-xs text-slate-500 font-normal">RH 56%</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">
              Wind: 8.2 km/h WNW • Solar: 845 W/m²
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>Daily ET₀: 4.1 mm/day</span>
            <span className="text-blue-700 font-semibold">Low Water Loss</span>
          </div>
        </div>

        {/* Card D: Cadastral Alignment Status */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Cadastral Integrity
            </span>
            <span className="p-1.5 rounded-lg bg-teal-50 text-teal-700">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 flex items-baseline gap-2">
              <span>100% Match</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">
              TN Patta #1428 • SF 184/1A (Annur)
            </span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Collabland FMB</span>
            {onOpenPattaChitta ? (
              <button
                onClick={onOpenPattaChitta}
                className="text-teal-700 font-bold hover:underline cursor-pointer"
              >
                Inspect FMB
              </button>
            ) : (
              <span className="text-teal-700 font-bold">Verified</span>
            )}
          </div>
        </div>
      </div>

      {/* 3. Real-Time Spectral Index Multi-Pass Trajectory Chart */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
              Sentinel-2 Multi-Temporal Analysis
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1">
              Vegetation Health (NDVI) & Canopy Moisture (NDMI) Trajectory
            </h3>
            <p className="text-xs text-slate-500">
              Continuous 10-meter resolution optical passes over {selectedPlot.plotCode} across the Kharif growing season.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span>NDVI (Crop Vigor)</span>
            </span>
            <span className="flex items-center gap-1.5 text-blue-700">
              <span className="w-3 h-3 rounded-full bg-blue-500" />
              <span>NDMI (Canopy Moisture)</span>
            </span>
            <span className="flex items-center gap-1.5 text-teal-700">
              <span className="w-3 h-3 rounded-full bg-teal-500" />
              <span>EVI (Biomass)</span>
            </span>
          </div>
        </div>

        {/* SVG Multi-Line Chart with Live Data Points */}
        <div className="relative pt-4 pb-2">
          <div className="w-full h-56 sm:h-64 flex items-end justify-between gap-2 px-2 border-b border-l border-slate-200 relative">
            {/* Horizontal Grid lines */}
            <div className="absolute inset-x-0 top-0 border-b border-slate-100 flex items-center justify-end pr-2 text-[10px] text-slate-400">
              1.00 Max
            </div>
            <div className="absolute inset-x-0 top-1/4 border-b border-slate-100 flex items-center justify-end pr-2 text-[10px] text-slate-400">
              0.75 High Vigor
            </div>
            <div className="absolute inset-x-0 top-2/4 border-b border-slate-100 flex items-center justify-end pr-2 text-[10px] text-slate-400">
              0.50 Moderate
            </div>
            <div className="absolute inset-x-0 top-3/4 border-b border-slate-100 flex items-center justify-end pr-2 text-[10px] text-slate-400">
              0.25 Low
            </div>

            {/* Passes Bar / Points Representation */}
            {historicalPasses.map((pass, idx) => {
              const isLive = idx === historicalPasses.length - 1;
              return (
                <div key={pass.date} className="flex-1 flex flex-col items-center h-full justify-end group z-10">
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-12 bg-slate-900 text-white text-[11px] font-mono py-1 px-2.5 rounded-lg shadow-lg pointer-events-none whitespace-nowrap z-20">
                    <div>{pass.date}: NDVI {pass.ndvi} • NDMI {pass.ndmi}</div>
                  </div>

                  {/* Visual columns & indicator dots */}
                  <div className="w-full flex items-end justify-center gap-1 sm:gap-2 h-full pb-2">
                    {/* NDVI bar */}
                    <div
                      className={`w-3 sm:w-4 rounded-t-md transition-all ${
                        isLive ? 'bg-emerald-500 animate-pulse shadow-md shadow-emerald-500/30' : 'bg-emerald-400/80 group-hover:bg-emerald-500'
                      }`}
                      style={{ height: `${pass.ndvi * 100}%` }}
                    />
                    {/* NDMI bar */}
                    <div
                      className={`w-2.5 sm:w-3 rounded-t-md transition-all ${
                        isLive ? 'bg-blue-500 animate-pulse' : 'bg-blue-400/80 group-hover:bg-blue-500'
                      }`}
                      style={{ height: `${pass.ndmi * 100}%` }}
                    />
                    {/* EVI bar */}
                    <div
                      className="w-2 sm:w-2.5 bg-teal-300/80 rounded-t-md group-hover:bg-teal-400 transition-all hidden md:block"
                      style={{ height: `${pass.evi * 100}%` }}
                    />
                  </div>

                  <span className={`text-[10px] font-mono mt-2 truncate ${isLive ? 'font-bold text-emerald-800' : 'text-slate-500'}`}>
                    {pass.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Interpretation Footer */}
        <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-emerald-100 text-emerald-800">
              <CheckCircle2 className="w-4 h-4" />
            </span>
            <span className="text-slate-700 font-medium">
              <span className="font-bold text-emerald-950">Agronomic Telemetry Verdict:</span> Steady upward vegetative trajectory (+27.4% NDVI gain since emergence). Crop canopy is healthy with zero observable moisture stress.
            </span>
          </div>

          <span className="text-[11px] font-mono text-emerald-800 font-bold bg-white px-3 py-1 rounded-lg border border-emerald-300 shrink-0 self-start sm:self-auto">
            Confidence: 98.4%
          </span>
        </div>
      </div>
    </div>
  );
};
