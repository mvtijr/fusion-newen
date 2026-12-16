import React from 'react';

interface SectionWatermarkProps {
  tone?: 'ink' | 'light';
  align?: 'center' | 'left' | 'right';
  sizeClass?: string;
  opacityClass?: string;
  repeatForTall?: boolean;
  fixed?: boolean;
}

export const SectionWatermark: React.FC<SectionWatermarkProps> = ({
  tone = 'ink',
  align = 'center',
  sizeClass = 'w-64 sm:w-80 lg:w-96 max-h-[82%]',
  opacityClass,
  repeatForTall = false,
  fixed = false,
}) => {
  const src =
    tone === 'light'
      ? '/images/brand/logo-watermark-light.png'
      : '/images/brand/logo-watermark-ink.png';

  const resolvedOpacity =
    opacityClass ||
    (fixed
      ? 'opacity-[0.06]'
      : tone === 'light'
        ? 'opacity-[0.075]'
        : 'opacity-[0.055]');

  if (fixed) {
    return (
      <div
        aria-hidden="true"
        data-section-watermark="fixed"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden select-none"
      >
        <img
          src={src}
          alt=""
          className={`w-72 max-w-[84vw] translate-y-8 object-contain blur-[0.4px] sm:w-96 lg:w-[440px] ${resolvedOpacity}`}
        />
      </div>
    );
  }

  const horizontalPos =
    align === 'left'
      ? 'left-6 sm:left-14'
      : align === 'right'
        ? 'right-4 sm:right-14'
        : 'left-1/2 -translate-x-1/2';

  if (repeatForTall) {
    return (
      <div
        aria-hidden="true"
        data-section-watermark="section"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          className={`absolute top-[25%] ${horizontalPos} -translate-y-1/2 object-contain blur-[0.5px] ${sizeClass} ${resolvedOpacity}`}
        />
        <img
          src={src}
          alt=""
          loading="lazy"
          className={`absolute top-[75%] ${horizontalPos} -translate-y-1/2 object-contain blur-[0.5px] ${sizeClass} ${resolvedOpacity}`}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      data-section-watermark="section"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`absolute top-1/2 ${horizontalPos} -translate-y-1/2 object-contain blur-[0.5px] ${sizeClass} ${resolvedOpacity}`}
      />
    </div>
  );
};
