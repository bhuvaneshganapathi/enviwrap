import React from 'react';

export type SdgCodeKey = 'SDG2' | 'SDG9' | 'SDG12' | 'SDG13' | 'SDG15';

interface SdgMeta {
  number: string;
  title: string;
  shortLabel: string;
  bgHex: string;
  badgeBgClass: string;
  borderClass: string;
  textClass: string;
  summary: string;
}

export const SDG_CATALOG: Record<SdgCodeKey, SdgMeta> = {
  SDG2: {
    number: '2',
    title: 'ZERO HUNGER',
    shortLabel: 'Zero Hunger',
    bgHex: '#DDA63A',
    badgeBgClass: 'bg-[#FFF9EB]',
    borderClass: 'border-[#DDA63A]/40',
    textClass: 'text-[#8C6314]',
    summary: 'Soil vitality & resilient smallholder crop productivity'
  },
  SDG9: {
    number: '9',
    title: 'INDUSTRY, INNOVATION AND INFRASTRUCTURE',
    shortLabel: 'Industry, Innovation & Infrastructure',
    bgHex: '#FD6925',
    badgeBgClass: 'bg-[#FFF3EC]',
    borderClass: 'border-[#FD6925]/35',
    textClass: 'text-[#A83806]',
    summary: 'Clean biomass processing & digital MRV architecture'
  },
  SDG12: {
    number: '12',
    title: 'RESPONSIBLE CONSUMPTION AND PRODUCTION',
    shortLabel: 'Responsible Consumption & Production',
    bgHex: '#BF8B2E',
    badgeBgClass: 'bg-[#FCF7EC]',
    borderClass: 'border-[#BF8B2E]/40',
    textClass: 'text-[#7A5513]',
    summary: 'Circular agri-waste valorisation & zero residue burning'
  },
  SDG13: {
    number: '13',
    title: 'CLIMATE ACTION',
    shortLabel: 'Climate Action',
    bgHex: '#3F7E44',
    badgeBgClass: 'bg-[#EEF6EF]',
    borderClass: 'border-[#3F7E44]/35',
    textClass: 'text-[#28572C]',
    summary: 'Measurable Scope 3 abatement & verifiable GHG insetting'
  },
  SDG15: {
    number: '15',
    title: 'LIFE ON LAND',
    shortLabel: 'Life on Land',
    bgHex: '#56C02B',
    badgeBgClass: 'bg-[#F0FAEB]',
    borderClass: 'border-[#56C02B]/40',
    textClass: 'text-[#2E7312]',
    summary: 'Regenerating degraded soils & terrestrial organic carbon'
  }
};

const renderSdgEmblem = (sdgKey: SdgCodeKey) => {
  switch (sdgKey) {
    case 'SDG2':
      // Official SDG 2 Zero Hunger: Steaming bowl
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 11c-2 2.5 2 4.5 0 7" strokeWidth="2.4" />
          <path d="M24 9c-2 2.5 2 4.5 0 7" strokeWidth="2.4" />
          <path d="M30 11c-2 2.5 2 4.5 0 7" strokeWidth="2.4" />
          <path
            d="M11 23h26c0 9-5.8 14-13 14s-13-5-13-14Z"
            fill="currentColor"
            stroke="none"
          />
          <rect x="17" y="38.5" width="14" height="2.6" rx="1.3" fill="currentColor" stroke="none" />
        </g>
      );
    case 'SDG9':
      // Official SDG 9 Industry, Innovation & Infrastructure: Isometric stacked cubes
      return (
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
          {/* Top cube */}
          <polygon points="24,9 31,13 24,17 17,13" fill="currentColor" fillOpacity="0.9" />
          <polygon points="17,13 24,17 24,25 17,21" fill="currentColor" fillOpacity="0.65" />
          <polygon points="31,13 24,17 24,25 31,21" fill="currentColor" fillOpacity="0.4" />
          {/* Bottom left cube */}
          <polygon points="16,22 23,26 16,30 9,26" fill="currentColor" fillOpacity="0.9" />
          <polygon points="9,26 16,30 16,38 9,34" fill="currentColor" fillOpacity="0.65" />
          <polygon points="23,26 16,30 16,38 23,34" fill="currentColor" fillOpacity="0.4" />
          {/* Bottom right cube */}
          <polygon points="32,22 39,26 32,30 25,26" fill="currentColor" fillOpacity="0.9" />
          <polygon points="25,26 32,30 32,38 25,34" fill="currentColor" fillOpacity="0.65" />
          <polygon points="39,26 32,30 32,38 39,34" fill="currentColor" fillOpacity="0.4" />
        </g>
      );
    case 'SDG12':
      // Official SDG 12 Responsible Consumption & Production: Infinity loop with directional arrow
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M19.5 29.5c-4.4 0-7.5-2.8-7.5-6.5s3.1-6.5 7.5-6.5c4.5 0 6.8 6.5 9 6.5s4.5 6.5 0 6.5-6.8-6.5-9-6.5"
            strokeWidth="3.2"
          />
          <path
            d="M28.5 16.5c4.4 0 7.5 2.8 7.5 6.5s-3.1 6.5-7.5 6.5"
            strokeWidth="3.2"
          />
          <polyline points="29,12.5 26,16.5 30,20" strokeWidth="2.8" />
        </g>
      );
    case 'SDG13':
      // Official SDG 13 Climate Action: Eye enclosing Earth globe
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M6.5 24C11 16 17.2 12.5 24 12.5S37 16 41.5 24C37 32 30.8 35.5 24 35.5S11 32 6.5 24Z"
            strokeWidth="2.6"
          />
          <circle cx="24" cy="24" r="7.5" fill="currentColor" fillOpacity="0.22" strokeWidth="2.2" />
          <path
            d="M21 18.5c1.5 1.5 1 3.5-.5 4.5s-1 3.5 1 4.5 4-1.5 5-1 2.5 1.5 2.5 2.5"
            strokeWidth="2.1"
          />
          <path d="M25.5 17.5c1.5.5 3 2 3 3.5" strokeWidth="2" />
        </g>
      );
    case 'SDG15':
      // Official SDG 15 Life on Land: Tree + soaring birds + terrestrial ground bars
      return (
        <g fill="currentColor" stroke="none">
          {/* Tree canopy */}
          <path d="M24 9c-4.8 0-8.5 3.6-8.5 8 0 1.4.4 2.7 1.1 3.8-1.3.9-2.1 2.4-2.1 4.1 0 2.8 2.3 5 5.2 5h1.8v5h3v-5h1.8c2.9 0 5.2-2.2 5.2-5 0-1.7-.8-3.2-2.1-4.1.7-1.1 1.1-2.4 1.1-3.8 0-4.4-3.7-8-8.5-8Z" />
          {/* Three birds */}
          <path
            d="M32 14c1.2-1 2.4-.5 3.2.5.8-1 2-1.5 3.2-.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11 13.5c1-.8 1.9-.4 2.5.4.6-.8 1.5-1.2 2.5-.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Ground bars */}
          <rect x="9" y="34" width="30" height="2.4" rx="1.2" />
          <rect x="9" y="38" width="30" height="2.4" rx="1.2" />
        </g>
      );
  }
};

interface SdgOfficialTileProps {
  sdgKey: SdgCodeKey;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Official color-coded UN SDG square emblem tile (exact UN hex fill + number + vector emblem).
 */
export const SdgOfficialTile: React.FC<SdgOfficialTileProps> = ({ sdgKey, size = 'md' }) => {
  const meta = SDG_CATALOG[sdgKey];

  if (size === 'sm') {
    return (
      <div
        className="w-7 h-7 rounded-md shrink-0 flex flex-col items-center justify-center text-white shadow-2xs select-none relative overflow-hidden"
        style={{ backgroundColor: meta.bgHex }}
        title={`SDG ${meta.number}: ${meta.shortLabel}`}
      >
        <span className="absolute top-0.5 left-1 text-[8px] font-black leading-none">
          {meta.number}
        </span>
        <svg viewBox="0 0 48 48" className="w-5 h-5 mt-1 text-white">
          {renderSdgEmblem(sdgKey)}
        </svg>
      </div>
    );
  }

  const dimClass = size === 'lg' ? 'w-16 h-16 rounded-xl p-1.5' : 'w-14 h-14 rounded-xl p-1.5';

  return (
    <div
      className={`${dimClass} shrink-0 flex flex-col justify-between text-white shadow-xs select-none`}
      style={{ backgroundColor: meta.bgHex }}
      title={`UN SDG ${meta.number}: ${meta.shortLabel}`}
    >
      <div className="flex items-start gap-1 leading-none">
        <span className="text-[13px] font-black tracking-tight">{meta.number}</span>
        <span className="text-[5.5px] font-extrabold leading-[1.08] uppercase tracking-tight line-clamp-2 opacity-95">
          {meta.title}
        </span>
      </div>
      <div className="flex items-center justify-center flex-1">
        <svg viewBox="0 0 48 48" className="w-8 h-8 text-white">
          {renderSdgEmblem(sdgKey)}
        </svg>
      </div>
    </div>
  );
};

interface SdgLogoChipProps {
  sdgKey: SdgCodeKey;
}

/**
 * Compact UN SDG pill pairing the official SDG square tile logo with its label.
 */
export const SdgLogoChip: React.FC<SdgLogoChipProps> = ({ sdgKey }) => {
  const meta = SDG_CATALOG[sdgKey];
  return (
    <span
      className={`inline-flex items-center gap-2 pr-3 pl-1 py-1 rounded-lg border text-[11px] font-bold ${meta.badgeBgClass} ${meta.borderClass} ${meta.textClass}`}
    >
      <SdgOfficialTile sdgKey={sdgKey} size="sm" />
      <span>
        SDG {meta.number}: {meta.shortLabel}
      </span>
    </span>
  );
};
