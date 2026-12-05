import React, { useState } from 'react';
import {
  Bell,
  ShieldCheck,
  AlertTriangle,
  Info,
  CheckCircle2,
  X,
  ExternalLink,
  Satellite,
  TestTube,
  Lock,
  Download,
  Trash2
} from 'lucide-react';

export interface SecurityAlert {
  id: string;
  category: 'SECURITY' | 'GEOFENCE' | 'MRV' | 'AGRONOMIC';
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  actionTarget?: string;
}

const INITIAL_ALERTS: SecurityAlert[] = [
  {
    id: 'alt-001',
    category: 'SECURITY',
    severity: 'INFO',
    title: 'Confidential Session Authenticated',
    description: 'Login authenticated from trusted IP (Coimbatore Agri-MRV Gateway). DPDP Act digital consent verified for Kharif 2026.',
    timestamp: 'Just now',
    read: false
  },
  {
    id: 'alt-002',
    category: 'GEOFENCE',
    severity: 'INFO',
    title: 'TN FMB Cadastral Boundary Verified',
    description: 'Collabland Survey Number 184/1A (Annur Taluk) verified with 100% boundary alignment against Tamil Nadu land database.',
    timestamp: '12 mins ago',
    read: false
  },
  {
    id: 'alt-003',
    category: 'MRV',
    severity: 'WARNING',
    title: 'Walkley-Black SOC Lab Custody Sealed',
    description: 'Core sample batch #SOC-2026-0812 delivered to ICAR-TNAU Department of Soil Science. Chain of custody confirmed.',
    timestamp: '1 hour ago',
    read: false
  },
  {
    id: 'alt-004',
    category: 'AGRONOMIC',
    severity: 'INFO',
    title: 'Sentinel-2 Cloud-Free Pass Logged',
    description: 'Fresh 10m multispectral capture acquired at 10:42 AM IST. 0% cloud cover over Annur Farmlands. NDVI: 0.74.',
    timestamp: '3 hours ago',
    read: true
  },
  {
    id: 'alt-005',
    category: 'SECURITY',
    severity: 'INFO',
    title: 'Cryptographic SHA-256 Ledger Updated',
    description: 'Farmer land parcel polygon and ground test report hash committed to immutable local MRV audit ledger.',
    timestamp: '5 hours ago',
    read: true
  }
];

interface SecurityAlertDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPattaChitta?: () => void;
  onOpenSatellite?: () => void;
}

export const SecurityAlertDrawer: React.FC<SecurityAlertDrawerProps> = ({
  isOpen,
  onClose,
  onOpenPattaChitta,
  onOpenSatellite
}) => {
  const [alerts, setAlerts] = useState<SecurityAlert[]>(INITIAL_ALERTS);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'SECURITY' | 'GEOFENCE' | 'MRV'>('ALL');

  const unreadCount = alerts.filter(a => !a.read).length;

  const markAllAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
  };

  const filteredAlerts = alerts.filter(a => {
    if (activeFilter === 'ALL') return true;
    return a.category === activeFilter;
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md h-full shadow-2xl border-l border-slate-200 flex flex-col text-slate-900 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center relative">
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Security & MRV Alerts</h3>
              <span className="text-[11px] text-slate-500 font-medium">
                {unreadCount} unread system notifications
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills & Actions */}
        <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
            {(['ALL', 'SECURITY', 'GEOFENCE', 'MRV'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all shrink-0 cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {alerts.length > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 shrink-0 cursor-pointer hover:underline"
            >
              Mark Read
            </button>
          )}
        </div>

        {/* Alert List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {filteredAlerts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </div>
              <h4 className="text-sm font-bold text-slate-700">All Security & MRV Checks Clear</h4>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                No active security warnings or geofence anomalies detected for your registered parcels.
              </p>
            </div>
          ) : (
            filteredAlerts.map(alert => (
              <div
                key={alert.id}
                className={`p-4 rounded-2xl border transition-all text-xs space-y-2 ${
                  alert.read
                    ? 'bg-white border-slate-200/80 text-slate-600'
                    : 'bg-slate-50 border-emerald-300 ring-1 ring-emerald-500/20 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {alert.category === 'SECURITY' && (
                      <span className="p-1 rounded-md bg-emerald-100 text-emerald-800">
                        <Lock className="w-3.5 h-3.5" />
                      </span>
                    )}
                    {alert.category === 'GEOFENCE' && (
                      <span className="p-1 rounded-md bg-cyan-100 text-cyan-800">
                        <Satellite className="w-3.5 h-3.5" />
                      </span>
                    )}
                    {alert.category === 'MRV' && (
                      <span className="p-1 rounded-md bg-amber-100 text-amber-800">
                        <TestTube className="w-3.5 h-3.5" />
                      </span>
                    )}
                    {alert.category === 'AGRONOMIC' && (
                      <span className="p-1 rounded-md bg-blue-100 text-blue-800">
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </span>
                    )}
                    <span className="font-extrabold text-slate-900 text-xs">
                      {alert.title}
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono shrink-0">
                    {alert.timestamp}
                  </span>
                </div>

                <p className="text-slate-600 leading-relaxed text-[11px]">
                  {alert.description}
                </p>

                {alert.id === 'alt-002' && onOpenPattaChitta && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenPattaChitta();
                    }}
                    className="mt-1 text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer underline decoration-dotted"
                  >
                    <span>Inspect TN Land Records (Patta #1428)</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}

                {alert.id === 'alt-004' && onOpenSatellite && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenSatellite();
                    }}
                    className="mt-1 text-[11px] font-bold text-cyan-700 hover:text-cyan-800 flex items-center gap-1 cursor-pointer underline decoration-dotted"
                  >
                    <span>View 10m Sentinel-2 Optical Pass</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer Audit Export */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
          <button
            onClick={clearAllAlerts}
            className="text-slate-500 hover:text-red-700 flex items-center gap-1 text-[11px] font-bold cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Feed</span>
          </button>

          <span className="text-[10px] font-mono text-slate-400">
            DPDP / ISO 27001 Audit Log
          </span>
        </div>
      </div>
    </div>
  );
};
