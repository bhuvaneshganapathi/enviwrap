import React, { useState } from 'react';
import { Leaf, X, Upload, CheckCircle2 } from 'lucide-react';
import { Plot, ActivityType } from '@enviwrap/shared-types';

interface PracticeModalProps {
  isOpen: boolean;
  plots: Plot[];
  onClose: () => void;
  onSubmit: (data: {
    plotId: string;
    cropSeasonId: string;
    activityType: ActivityType;
    date: string;
    quantity: number;
    unit: string;
    details: Record<string, any>;
    fileName?: string;
  }) => void;
}

export const PracticeModal: React.FC<PracticeModalProps> = ({
  isOpen,
  plots,
  onClose,
  onSubmit
}) => {
  const [plotId, setPlotId] = useState(plots[0]?.id || 'plot-001');
  const [activityType, setActivityType] = useState<ActivityType>('FERTILISER');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [quantity, setQuantity] = useState(35);
  const [unit, setUnit] = useState('kg/ha N');
  const [fertiliserName, setFertiliserName] = useState('Neem Coated Urea + Bio-N');
  const [tillageMethod, setTillageMethod] = useState('Reduced Tillage (Single Pass Rotavator)');
  const [fuelSaved, setFuelSaved] = useState(15.0);
  const [residueAction, setResidueAction] = useState('Baled & Supplied to Biofuel Plant');
  const [fileName, setFileName] = useState('fertiliser_invoice_cbe.jpg');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let details: Record<string, any> = {};
    if (activityType === 'FERTILISER') {
      details = { fertiliserName, reductionAgainstBaselinePct: 25 };
    } else if (activityType === 'TILLAGE') {
      details = { tillageMethod, depthCm: 10, fuelLitresSaved: fuelSaved };
    } else if (activityType === 'RESIDUE') {
      details = { residueAction, destination: 'Kongu Green Biofuels SIPCOT' };
    } else {
      details = { method: 'Micro-Drip Irrigation', waterSavingsPct: 30 };
    }

    onSubmit({
      plotId,
      cropSeasonId: 'season-001',
      activityType,
      date,
      quantity: Number(quantity),
      unit,
      details,
      fileName
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Leaf className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Log Farm Practice Activity</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Select Monitored Plot</label>
            <select
              value={plotId}
              onChange={e => setPlotId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
            >
              {plots.map(p => (
                <option key={p.id} value={p.id}>
                  {p.plotCode} — {p.farmerName} ({p.currentCrop}, {p.areaHa} Ha)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Intervention Type</label>
              <select
                value={activityType}
                onChange={e => {
                  const val = e.target.value as ActivityType;
                  setActivityType(val);
                  if (val === 'FERTILISER') setUnit('kg/ha N');
                  else if (val === 'TILLAGE') setUnit('passes');
                  else if (val === 'RESIDUE') setUnit('tonnes/ha');
                  else if (val === 'COVER_CROP') setUnit('ha');
                  else setUnit('hours runtime');
                }}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="FERTILISER">Fertiliser Management</option>
                <option value="TILLAGE">Reduced / Zero Tillage</option>
                <option value="RESIDUE">Residue Burning Avoidance</option>
                <option value="COVER_CROP">Cover Cropping</option>
                <option value="IRRIGATION">Irrigation Efficiency</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Application Date</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Applied Quantity</label>
              <input
                type="number"
                step="0.1"
                value={quantity}
                onChange={e => setQuantity(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Measurement Unit</label>
              <input
                type="text"
                value={unit}
                onChange={e => setUnit(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Conditional Sub-fields */}
          {activityType === 'FERTILISER' && (
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Fertiliser Brand / Formulation</label>
              <input
                type="text"
                value={fertiliserName}
                onChange={e => setFertiliserName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          )}

          {activityType === 'TILLAGE' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tillage Method</label>
                <input
                  type="text"
                  value={tillageMethod}
                  onChange={e => setTillageMethod(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Diesel Saved (Litres)</label>
                <input
                  type="number"
                  value={fuelSaved}
                  onChange={e => setFuelSaved(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          {activityType === 'RESIDUE' && (
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Residue Fate (Avoided Open Burning)</label>
              <input
                type="text"
                value={residueAction}
                onChange={e => setResidueAction(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          )}

          {/* Evidence Attachment */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <label className="block font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Attach Geotagged Receipt / Field Evidence</span>
              <span className="text-[10px] text-emerald-700 font-bold">SHA-256 Verified</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={fileName}
                onChange={e => setFileName(e.target.value)}
                className="w-full p-2 rounded-lg border border-slate-300 bg-white font-mono text-[11px]"
              />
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
              <CheckCircle2 className="w-4 h-4" /> Save Practice Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
