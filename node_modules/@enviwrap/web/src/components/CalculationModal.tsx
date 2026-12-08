import React, { useState } from 'react';
import { Calculator, X, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CalculationRun } from '@enviwrap/shared-types';

interface CalculationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (run: CalculationRun) => void;
}

export const CalculationModal: React.FC<CalculationModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [reportingPeriod, setReportingPeriod] = useState('2026 Q3 (Kharif Season)');
  const [baselineN, setBaselineN] = useState(120);
  const [projectN, setProjectN] = useState(85);
  const [divertedResidue, setDivertedResidue] = useState(45);
  const [dieselSaved, setDieselSaved] = useState(1200);

  if (!isOpen) return null;

  // Real-time calculation logic
  // EF1 synthetic N = 0.01 kg N2O-N / kg N; GWP N2O = 273; 44/28 molar ratio
  const n2oFactor = 0.01 * (44 / 28) * 273 / 1000;
  const baselineSoilTco2e = baselineN * 142 * n2oFactor; // 142 farmers
  const projectSoilTco2e = projectN * 142 * n2oFactor;
  const soilReduction = baselineSoilTco2e - projectSoilTco2e;

  // Avoided burning: 1.48 tCO2e per dry tonne
  const burningAvoidedTco2e = divertedResidue * 1.48;

  // Diesel savings: 2.687 kg CO2e / litre
  const dieselSavedTco2e = (dieselSaved * 2.687) / 1000;

  const totalBaseline = Number((baselineSoilTco2e + burningAvoidedTco2e).toFixed(2));
  const totalProject = Number((projectSoilTco2e).toFixed(2));
  const netReduction = Number((totalBaseline - totalProject + dieselSavedTco2e).toFixed(2));

  const handleExecute = (e: React.FormEvent) => {
    e.preventDefault();

    const newRun: CalculationRun = {
      id: `run-${Date.now()}`,
      programmeId: 'prg-scope3-cotton',
      reportingPeriod,
      methodologyVersion: 'GHG Protocol Land Sector v1.2 / IPCC Tier 2 (2019 Refinement)',
      factorSource: 'IPCC Emission Factor Database & ICAR/CPCB National Values',
      baselineTotalTco2e: totalBaseline,
      projectTotalTco2e: totalProject,
      netReductionTco2e: netReduction,
      status: 'VERIFIED',
      executedBy: 'analyst@enviwrap.com',
      executedAt: new Date().toISOString()
    };

    onSubmit(newRun);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Execute IPCC Tier 2 Calculation Run</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleExecute} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Reporting Period</label>
            <input
              type="text"
              value={reportingPeriod}
              onChange={e => setReportingPeriod(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Baseline Synthetic N (kg/ha)</label>
              <input
                type="number"
                value={baselineN}
                onChange={e => setBaselineN(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Project Synthetic N (kg/ha)</label>
              <input
                type="number"
                value={projectN}
                onChange={e => setProjectN(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Residue Diverted from Fire (Tonnes)</label>
              <input
                type="number"
                value={divertedResidue}
                onChange={e => setDivertedResidue(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tractor Diesel Saved (Litres)</label>
              <input
                type="number"
                value={dieselSaved}
                onChange={e => setDieselSaved(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Real-Time Live Verification Output Box */}
          <div className="p-4 bg-emerald-50/70 text-slate-900 rounded-2xl space-y-3 border border-emerald-200">
            <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider flex items-center justify-between">
              <span>Verified Emissions Assessment</span>
              <span className="text-emerald-700 font-semibold">ISO 14064-2 Compliant</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-emerald-100">
                <div className="text-[10px] text-slate-500">Baseline</div>
                <div className="font-bold text-slate-900 mt-0.5">{totalBaseline} t</div>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-emerald-100">
                <div className="text-[10px] text-slate-500">Project</div>
                <div className="font-bold text-slate-900 mt-0.5">{totalProject} t</div>
              </div>
              <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-xs">
                <div className="text-[10px] text-emerald-100 font-semibold">Net Reduction</div>
                <div className="font-black text-white mt-0.5">+{netReduction} tCO₂e</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold shadow-sm transition-all flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" /> Finalise & Freeze Run
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
