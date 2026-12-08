import React from 'react';

interface BrandWatermarkProps {
  opacityClass?: string;
}

/**
 * Ambient low-visibility ENVIWRAP brand watermark background layer.
 * Uses mix-blend-multiply so the clean light canvas integrates seamlessly
 * into #F8FAFC without obstructing interactive foreground layers.
 */
export const BrandWatermark: React.FC<BrandWatermarkProps> = ({
  opacityClass = 'opacity-[0.06]'
}) => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none select-none flex items-center justify-center overflow-hidden"
  >
    <img
      src="/images/enviwrap-logo.png"
      alt=""
      className={`w-[440px] sm:w-[600px] lg:w-[720px] max-w-[85vw] h-auto object-contain mix-blend-multiply ${opacityClass}`}
    />
  </div>
);
