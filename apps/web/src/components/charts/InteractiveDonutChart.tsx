import React, { useState } from 'react';

export interface DonutSegment {
  name: string;
  value: number;
  pct?: number;
  color?: string;
  fill?: string;
}

interface InteractiveDonutChartProps {
  data: DonutSegment[];
  totalLabel?: string;
  subLabel?: string;
  size?: number;
}

const DEFAULT_COLORS = ['#059669', '#d97706', '#2563eb', '#7c3aed', '#0891b2'];

export const InteractiveDonutChart: React.FC<InteractiveDonutChartProps> = ({
  data,
  totalLabel = '124.4 tCO₂e',
  subLabel = 'Abatement',
  size = 180
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const totalValue = data.reduce((sum, item) => sum + (Number(item.value) || 0), 0);
  
  // Calculate polar coordinates for SVG donut segments
  const center = size / 2;
  const strokeWidth = 26;
  const radius = (size - strokeWidth) / 2 - 4;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-90 origin-center"
        >
          {/* Subtle background track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
          />

          {/* Slices */}
          {data.map((item, index) => {
            const itemVal = Number(item.value) || 0;
            const slicePercent = totalValue > 0 ? itemVal / totalValue : 0;
            const strokeDasharray = `${slicePercent * circumference} ${circumference}`;
            const strokeDashoffset = -accumulatedPercent * circumference;
            const color = item.color || item.fill || DEFAULT_COLORS[index % DEFAULT_COLORS.length];
            const isHovered = hoveredIdx === index;

            accumulatedPercent += slicePercent;

            return (
              <circle
                key={index}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-300 ease-out cursor-pointer"
                style={{
                  filter: isHovered ? `drop-shadow(0 0 6px ${color}80)` : 'none'
                }}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>

        {/* Center Text Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
          {hoveredIdx !== null ? (
            <>
              <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider truncate max-w-[110px]">
                {data[hoveredIdx].name}
              </span>
              <span className="text-sm font-black text-slate-900 stat-num">
                {data[hoveredIdx].value} t
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded-full border border-emerald-200 mt-0.5">
                {data[hoveredIdx].pct ?? Math.round(((data[hoveredIdx].value || 0) / (totalValue || 1)) * 100)}%
              </span>
            </>
          ) : (
            <>
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                {subLabel}
              </span>
              <span className="text-sm font-black text-slate-900 stat-num">
                {totalLabel}
              </span>
              <span className="text-[9px] font-semibold text-slate-400">
                100% Verified
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
