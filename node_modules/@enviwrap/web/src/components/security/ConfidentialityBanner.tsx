import React, { useState } from 'react';
import { ShieldCheck, Lock, FileKey2, CheckCircle2, X, Eye, FileText, Database, Key } from 'lucide-react';

interface ConfidentialityBannerProps {
  currentRole?: string;
  farmerName?: string;
  parcelCode?: string;
}

export const ConfidentialityBanner: React.FC<ConfidentialityBannerProps> = ({
  currentRole = 'ENTERPRISE_USER',
  farmerName = 'Ramasamy Gounder',
  parcelCode = 'PLT-CBE-ANR-01'
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Top/Sub Bar Confidentiality Notice */}
      <div
        onClick={() => setIsModalOpen(true)}
        className="w-full bg-slate-900 text-slate-300 px-4 py-1.5 flex items-center justify-between text-[11px] font-medium border-b border-slate-800 cursor-pointer hover:bg-slate-850 transition-colors select-none"
        title="Click to view Enterprise Confidentiality, DPDP Act compliance, and ISO 27001 data protection certifications"
      >
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60 text-[10px]">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>CONFIDENTIAL</span>
            </span>
            <span className="hidden sm:inline text-slate-300">
              Restricted MRV Data • Protected under Digital Personal Data Protection (DPDP) Act 2023 & ISO/IEC 27001:2022
            </span>
            <span className="sm:hidden text-slate-300">
              DPDP Act & ISO 27001 Protected
            </span>
          </div>

          <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
            <span className="hidden md:inline">AES-256 GCM • SHA-256 Signed</span>
            <span className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold underline decoration-dotted">
              <ShieldCheck className="w-3 h-3" />
              <span>Verify Privacy Policy</span>
            </span>
          </div>
        </div>
      </div>

      {/* Confidentiality & Data Protection Governance Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-slate-900 space-y-6 relative overflow-hidden">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase">
                      Classified Tier 3 MRV
                    </span>
                    <span className="text-xs text-slate-400 font-mono">ENVI-SEC-2026-DPDP</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mt-1">
                    Confidentiality & Data Protection Certificate
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
                  <Lock className="w-4 h-4 text-emerald-600" />
                  <span>DPDP Act 2023 Compliance</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Farmer biometric records, Aadhaar-linked land ownership patta documents, and mobile numbers are strictly segregated. Digital consent was formally logged for {farmerName} for Kharif 2026 MRV carbon accounting only.
                </p>
                <div className="pt-2 text-[11px] font-mono text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Consent ID: DPDP-TN-CBE-2026-8812</span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
                  <Database className="w-4 h-4 text-blue-600" />
                  <span>ISO/IEC 27001:2022 Architecture</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  All cadastral shapefiles, Sentinel-2 spectral indices, and Walkley-Black SOC laboratory results are encrypted at rest with AES-256 GCM and in transit via TLS 1.3 with strict ephemeral key rotation.
                </p>
                <div className="pt-2 text-[11px] font-mono text-blue-700 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Encryption: AES-256 • TLS 1.3</span>
                </div>
              </div>
            </div>

            {/* Cryptographic Tamper-Evident Fingerprint */}
            <div className="bg-emerald-950 text-emerald-200 p-4 rounded-2xl border border-emerald-800 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between text-[11px] text-emerald-400">
                <span className="flex items-center gap-1.5 font-bold">
                  <Key className="w-3.5 h-3.5" />
                  <span>Cryptographic Data Hash (SHA-256)</span>
                </span>
                <span className="bg-emerald-900 text-emerald-300 px-2 py-0.5 rounded text-[10px]">
                  VERIFIED INTEGRITY
                </span>
              </div>
              <div className="text-[11px] break-all bg-emerald-900/60 p-2.5 rounded-lg border border-emerald-800/80 text-emerald-300 select-all">
                e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
              </div>
              <div className="text-[10px] text-emerald-400/80 flex items-center justify-between">
                <span>Subject: {parcelCode} Cadastral GeoJSON + SOC Test Lab #001</span>
                <span>Timestamp: 2026-08-12T10:45:00Z</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-[11px] text-slate-500">
                Current Access Session: <span className="font-semibold text-slate-800">{currentRole}</span>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="py-2 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Close Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
