import React from 'react';

export type GrecaTone = 'charcoal' | 'carmine' | 'gold' | 'cream';

interface GrecaBandProps {
  tone?: GrecaTone;
  height?: number;
  className?: string;
}

const TONE_CLASSES: Record<GrecaTone, string> = {
  charcoal: 'bg-ink',
  carmine: 'bg-carmine',
  gold: 'bg-amber-gold',
  cream: 'bg-canvas',
};

/**
 * Decorative Mapuche stepped-diamond band (greca) matching the Fusión Newen emblem.
 * Uses CSS mask-image over a crisp repeating SVG tile for sharp rendering in any brand tone.
 */
export const GrecaBand: React.FC<GrecaBandProps> = ({
  tone = 'charcoal',
  height = 8,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${TONE_CLASSES[tone]} ${className}`}
      style={{
        height: `${height}px`,
        WebkitMaskImage: "url('/images/greca-tile.svg')",
        maskImage: "url('/images/greca-tile.svg')",
        WebkitMaskRepeat: 'repeat-x',
        maskRepeat: 'repeat-x',
        WebkitMaskSize: `auto ${height}px`,
        maskSize: `auto ${height}px`,
        WebkitMaskPosition: 'left center',
        maskPosition: 'left center',
      }}
    />
  );
};

interface WunelfeStarProps {
  tone?: GrecaTone;
  size?: number;
  className?: string;
}

/**
 * Original 8-pointed Wüñelfe emblem from the Fusión Newen logo.
 * Rendered via CSS mask-image over the transparent PNG mask so it matches any brand tone cleanly.
 */
export const WunelfeStar: React.FC<WunelfeStarProps> = ({
  tone = 'carmine',
  size = 32,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none shrink-0 select-none ${TONE_CLASSES[tone]} ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        WebkitMaskImage: "url('/images/wunelfe-star.png')",
        maskImage: "url('/images/wunelfe-star.png')",
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
};
