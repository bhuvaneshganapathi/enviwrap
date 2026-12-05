import React, { useState } from 'react';
import { BiomassBatch } from '@enviwrap/shared-types';
import { RolePermissions } from '../../services/permissions.js';
import { Truck, Scale, CheckCircle2, Plus, Flame, FileText, Lock, ArrowRight, Layers, Search } from 'lucide-react';

interface BiomassViewProps {
  batches: BiomassBatch[];
  permissions: RolePermissions;
  onCreateBatch: () => void;
  onNavigateToSlips?: () => void;
}

export const BiomassView: React.FC<BiomassViewProps> = ({
  batches,
  permissions,
  onCreateBatch,
  onNavigateToSlips
}) => {
  const [searchFilter, setSearchFilter] = useState('');

  const totalNetTonnes = batches.reduce((acc, b) => acc + b.netWeightKg, 0) / 1000;
  const totalAvoidedBurning = batches.reduce((acc, b) => acc + (b.avoidedBurningTco2e || 0), 0);

  const filteredBatches = batches.filter(b =>
    b.batchNumber.toLowerCase().includes(searchFilter.toLowerCase()) ||
    b.feedstockType.toLowerCase().includes(searchFilter.toLowerCase()) ||
    b.supplierName.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Single Clean Top Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-700 border border-amber-500/20 shadow-xs">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Biomass Supply Chain &amp; Feedstock Inventory
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                  Coimbatore Sourcing Hub
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Kongu Biofuels SIPCOT
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-3xl leading-relaxed">
                Agricultural crop residue sourcing, storage inventory, moisture quality testing (&lt;12%), and coal displacement verification across Tamil Nadu agro-industrial clusters.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
          {onNavigateToSlips && (
            <button
              onClick={onNavigateToSlips}
              className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-xs transition-all flex items-center gap-2 cursor-pointer group"
            >
              <Scale className="w-4 h-4 text-emerald-700" />
              <span>Weighbridge Slips Desk</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </button>
          )}

          <button
            onClick={permissions.canCreateBiomassBatch ? onCreateBatch : undefined}
            disabled={!permissions.canCreateBiomassBatch}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold shadow-sm transition-all flex items-center gap-2 ${
              permissions.canCreateBiomassBatch
                ? 'bg-amber-600 hover:bg-amber-700 text-white cursor-pointer shadow-md'
                : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
            }`}
            title={permissions.canCreateBiomassBatch ? 'Create batch' : 'Requires Biomass Operator or Admin role'}
          >
            {permissions.canCreateBiomassBatch ? <Plus className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
            <span>Log Truck Scale Weighment</span>
          </button>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Net Biomass Procured</div>
          <div className="text-2xl sm:text-3xl font-black text-amber-700 tabular-nums">
            {totalNetTonnes.toFixed(1)} <span className="text-sm font-semibold text-slate-500">Tonnes</span>
          </div>
          <div className="text-xs text-slate-500 pt-1">Certified gross/tare weighbridge tickets</div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Avoided Open Field Stubble Burning</div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 tabular-nums">
            +{totalAvoidedBurning.toFixed(1)} <span className="text-sm font-semibold text-emerald-600">tCO₂e</span>
          </div>
          <div className="text-xs text-slate-500 pt-1">1.48 tCO₂e / dry tonne residue emission factor</div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Primary Biofuel Customer</div>
          <div className="text-base font-bold text-slate-900 pt-1 flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Kongu Green Biofuels Ltd</span>
          </div>
          <div className="text-xs text-slate-500">SIPCOT Industrial Area, Perundurai Hub #2</div>
        </div>
      </div>

      {/* Feedstock Batches Table */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm">
        <div className="p-5 sm:px-6 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-slate-900 text-sm sm:text-base">Traceable Feedstock Batches</h2>
            <p className="text-xs text-slate-500">Source farm parcel to industrial consumer delivery lineage</p>
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchFilter}
              onChange={e => setSearchFilter(e.target.value)}
              placeholder="Search batch #, feedstock, FPO..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-600"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase font-semibold text-[11px]">
              <tr>
                <th className="px-5 py-3.5">Batch Number</th>
                <th className="px-5 py-3.5">Feedstock Residue</th>
                <th className="px-5 py-3.5">Supplier FPO</th>
                <th className="px-5 py-3.5">Gross / Tare</th>
                <th className="px-5 py-3.5">Net Weight</th>
                <th className="px-5 py-3.5">Moisture &amp; Ash</th>
                <th className="px-5 py-3.5">Avoided Burning</th>
                <th className="px-5 py-3.5">Delivery Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredBatches.map(batch => (
                <tr key={batch.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-bold text-slate-900 font-mono text-[11px]">{batch.batchNumber}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{batch.feedstockType.replace('_', ' ')}</td>
                  <td className="px-5 py-4">{batch.supplierName}</td>
                  <td className="px-5 py-4 text-slate-500 tabular-nums">
                    {(batch.grossWeightKg / 1000).toFixed(1)}t / {(batch.tareWeightKg / 1000).toFixed(1)}t
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-900 tabular-nums">
                    {(batch.netWeightKg / 1000).toFixed(2)} Tonnes
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-emerald-800 font-bold tabular-nums">{batch.moisturePct}% H₂O</span> &bull;{' '}
                    <span className="text-slate-500 tabular-nums">{batch.ashPct}% Ash</span>
                  </td>
                  <td className="px-5 py-4 font-bold text-emerald-700 tabular-nums">
                    +{batch.avoidedBurningTco2e} tCO₂e
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {batch.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredBatches.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-8 text-center text-slate-400">
                    No batches match your search filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
