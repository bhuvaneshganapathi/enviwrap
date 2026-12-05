import React, { useState } from 'react';
import { Truck, X, Scale, Sparkles, CheckCircle2 } from 'lucide-react';
import { BiomassBatch, FeedstockType } from '@enviwrap/shared-types';

interface BiomassBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (batch: BiomassBatch) => void;
}

export const BiomassBatchModal: React.FC<BiomassBatchModalProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [feedstockType, setFeedstockType] = useState<FeedstockType>('PADDY_STRAW');
  const [supplierName, setSupplierName] = useState('Kovai Farmers Producer Co-operative');
  const [grossWeightKg, setGrossWeightKg] = useState(8400);
  const [tareWeightKg, setTareWeightKg] = useState(3800);
  const [moisturePct, setMoisturePct] = useState(12.5);
  const [ashPct, setAshPct] = useState(5.2);
  const [destinationPlant, setDestinationPlant] = useState('Kongu Green Biofuels SIPCOT');

  if (!isOpen) return null;

  // Real-time calculations:
  const netWeightKg = Math.max(0, grossWeightKg - tareWeightKg);
  const netTonnes = netWeightKg / 1000;
  // Dry biomass = Net weight * (1 - moisturePct/100)
  const dryTonnes = netTonnes * (1 - moisturePct / 100);
  // Avoided open burning factor = 1.48 tCO2e / dry tonne
  const avoidedBurningTco2e = Number((dryTonnes * 1.48).toFixed(2));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const batchNumber = `BIO-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newBatch: BiomassBatch = {
      id: `batch-${Date.now()}`,
      batchNumber,
      feedstockType,
      supplierName,
      grossWeightKg: Number(grossWeightKg),
      tareWeightKg: Number(tareWeightKg),
      netWeightKg,
      moisturePct: Number(moisturePct),
      ashPct: Number(ashPct),
      collectionDate: new Date().toISOString(),
      status: 'DELIVERED',
      buyerName: destinationPlant,
      avoidedBurningTco2e
    };

    onSubmit(newBatch);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Register Biomass Weighbridge Batch</h3>
              <p className="text-[11px] text-slate-500">Certified Gross/Tare Scale Ticket & Avoided Burning</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Feedstock Crop Residue</label>
              <select
                value={feedstockType}
                onChange={e => setFeedstockType(e.target.value as FeedstockType)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="PADDY_STRAW">Paddy Straw</option>
                <option value="COCONUT_SHELL">Coconut Shell</option>
                <option value="SUGARCANE_BAGASSE">Sugarcane Bagasse</option>
                <option value="COTTON_STALK">Cotton Stalk</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Supplier FPO / Aggregator</label>
              <input
                type="text"
                value={supplierName}
                onChange={e => setSupplierName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Weighbridge Scales */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-slate-800 font-bold">
              <Scale className="w-4 h-4 text-emerald-600" />
              <span>Certified Weighbridge Measurement (kg)</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Gross Weight (Loaded Truck)</label>
                <input
                  type="number"
                  step="10"
                  value={grossWeightKg}
                  onChange={e => setGrossWeightKg(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none font-bold"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tare Weight (Empty Truck)</label>
                <input
                  type="number"
                  step="10"
                  value={tareWeightKg}
                  onChange={e => setTareWeightKg(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none font-bold"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-slate-200">
              <span className="text-slate-500 font-medium">Calculated Net Biomass:</span>
              <span className="font-mono font-black text-slate-900 text-sm">
                {netWeightKg.toLocaleString()} kg ({netTonnes.toFixed(2)} Tonnes)
              </span>
            </div>
          </div>

          {/* Quality Testing */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Moisture Content (%)</label>
              <input
                type="number"
                step="0.1"
                value={moisturePct}
                onChange={e => setMoisturePct(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none font-bold"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Ash Content (%)</label>
              <input
                type="number"
                step="0.1"
                value={ashPct}
                onChange={e => setAshPct(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none font-bold"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Off-taker / Biofuel Destination</label>
            <input
              type="text"
              value={destinationPlant}
              onChange={e => setDestinationPlant(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              required
            />
          </div>

          {/* Avoided burning preview */}
          <div className="p-3.5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" /> Avoided Open Field Burning
              </span>
              <span className="text-[11px] font-mono text-emerald-800">1.48 tCO₂e/dry tonne</span>
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-slate-600 text-[11px]">Carbon Offset Abatement:</span>
              <span className="text-xl font-black text-emerald-700">+{avoidedBurningTco2e} tCO₂e</span>
            </div>
            <div className="text-[10px] text-slate-500">
              Dry Biomass: {dryTonnes.toFixed(2)}t after adjusting for {moisturePct}% moisture.
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-semibold shadow-sm transition-all"
            >
              Save Weighbridge Batch
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
