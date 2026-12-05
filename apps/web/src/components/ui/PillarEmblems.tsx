import React from 'react';

export type PillarKey = 'soil' | 'valorisation' | 'mrv' | 'scope3';

interface PillarLogoBadgeProps {
  pillar: PillarKey;
}

/**
 * Custom multi-color bespoke SVG domain logos for ENVIWRAP's four core pillars.
 */
export const PillarLogoBadge: React.FC<PillarLogoBadgeProps> = ({ pillar }) => {
  switch (pillar) {
    case 'soil':
      return (
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-teal-50 border border-emerald-200 shadow-xs flex items-center justify-center shrink-0">
          <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
            {/* Soft aura circle */}
            <circle cx="32" cy="32" r="24" fill="#ECFDF5" />
            {/* Carbon-rich soil horizon */}
            <path d="M12 46c6-4 14-6 20-6s14 2 20 6v4H12v-4Z" fill="#78350F" fillOpacity="0.88" />
            <path d="M12 49c6-2.5 14-3.5 20-3.5s14 1 20 3.5" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
            {/* Sprouting stem and two leaves */}
            <path d="M32 42V25" stroke="#047857" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M32 30c-7-1-12-6-11-12 6 0 11 4 11 12Z" fill="#10B981" />
            <path d="M32 27c7-1 12-5 11-11-6 0-11 4-11 11Z" fill="#059669" />
            {/* Amber carbon-rich liquid drop */}
            <path
              d="M47 16s5 6.2 5 9.5a5 5 0 1 1-10 0c0-3.3 5-9.5 5-9.5Z"
              fill="#D97706"
              stroke="#FFFBEB"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      );

    case 'valorisation':
      return (
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-50 via-white to-orange-50 border border-amber-200 shadow-xs flex items-center justify-center shrink-0">
          <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
            <circle cx="32" cy="32" r="24" fill="#FFFBEB" />
            {/* Circular valorisation arcs */}
            <path
              d="M19 20a18 18 0 0 1 27 2"
              stroke="#059669"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <polygon points="48,17 48,25 40,23" fill="#059669" />
            <path
              d="M45 44a18 18 0 0 1-27-2"
              stroke="#D97706"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <polygon points="16,47 16,39 24,41" fill="#D97706" />
            {/* Center golden agri-residue grain stalk */}
            <path d="M32 43V22" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="27" cy="27" rx="3.2" ry="2" transform="rotate(-30 27 27)" fill="#F59E0B" />
            <ellipse cx="37" cy="27" rx="3.2" ry="2" transform="rotate(30 37 27)" fill="#F59E0B" />
            <ellipse cx="27" cy="34" rx="3.2" ry="2" transform="rotate(-30 27 34)" fill="#D97706" />
            <ellipse cx="37" cy="34" rx="3.2" ry="2" transform="rotate(30 37 34)" fill="#D97706" />
            <circle cx="32" cy="19" r="2.5" fill="#10B981" />
          </svg>
        </div>
      );

    case 'mrv':
      return (
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200 shadow-xs flex items-center justify-center shrink-0">
          <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
            <circle cx="32" cy="32" r="24" fill="#F0F9FF" />
            {/* Gridded farmland parcel polygon */}
            <polygon points="14,44 32,37 50,44 32,52" fill="#10B981" fillOpacity="0.88" stroke="#047857" strokeWidth="1.5" />
            <path d="M23 40.5L41 48M41 40.5L23 48" stroke="#ECFDF5" strokeWidth="1.2" />
            {/* Telemetry signal waves */}
            <path d="M24 31c4-2.5 12-2.5 16 0" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
            <path d="M27 27c2.5-1.5 7.5-1.5 10 0" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
            {/* Satellite body & solar panels */}
            <rect x="28" y="13" width="8" height="10" rx="2" fill="#0369A1" />
            <rect x="16" y="15" width="10" height="6" rx="1.2" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2" />
            <rect x="38" y="15" width="10" height="6" rx="1.2" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2" />
            <circle cx="32" cy="24.5" r="2" fill="#10B981" />
          </svg>
        </div>
      );

    case 'scope3':
      return (
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-50 via-white to-emerald-50 border border-teal-200 shadow-xs flex items-center justify-center shrink-0">
          <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none">
            <circle cx="32" cy="32" r="24" fill="#F0FDFA" />
            {/* Rising soil carbon bars behind trend */}
            <rect x="16" y="38" width="6" height="11" rx="2" fill="#99F6E4" />
            <rect x="26" y="33" width="6" height="16" rx="2" fill="#5EEAD4" />
            <rect x="36" y="27" width="6" height="22" rx="2" fill="#14B8A6" />
            {/* Decarbonisation downward arrow trajectory */}
            <path
              d="M15 20l13 9 9-4 12 9"
              stroke="#0F766E"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="51,35 43,35 48,28" fill="#0F766E" />
            {/* Verified climate leaf seal top-right */}
            <circle cx="46" cy="18" r="7.5" fill="#059669" />
            <path d="M43 18.2l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
  }
};
