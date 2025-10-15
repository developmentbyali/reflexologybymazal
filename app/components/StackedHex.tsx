import React from 'react';

type Props = {
  size?: number; // visual size in px
  gap?: number; // gap between layers in px (before vertical scale)
  layers?: number; // number of stacked layers (bottom -> top)
  colors?: string[]; // optional colors (length should be >= layers)
  className?: string;
  ariaHidden?: boolean;
};

export default function StackedHex({
  size = 40,
  gap = 6,
  layers = 5,
  colors,
  className,
  ariaHidden = true,
}: Props) {
  // New SVG-based implementation. Keep props for compatibility.
  // The provided SVG uses viewBox width 121 and height 140 (viewBox="39.5 30 121 140").
  const VIEWBOX = { w: 121, h: 140 };
  const height = Math.round((size * VIEWBOX.h) / VIEWBOX.w);

  return (
    <span className={className} aria-hidden={ariaHidden}>
      <svg preserveAspectRatio="xMidYMid meet" data-bbox="39.5 30 121 140" viewBox="39.5 30 121 140" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden={ariaHidden} aria-label={ariaHidden ? '' : 'stacked hex'} width={size} height={height}>
        <defs>
          <style>{`#comp-loofmk1w__item-ker6vlu0 svg [data-color="1"] {fill: #2F2E2E;}`}</style>
        </defs>
        <g>
          <path opacity=".15" fill="#4acdde" d="M100 30L39.5 65.1v40.6L100 70.8l60.5 34.9v29.2-69.8L100 30z" data-color="1"></path>
          <path fill="#4acdde" opacity=".25" d="M100 70.8l-60.5 34.9v11.9l60.5-35 60.5 35v17.3-29.2L100 70.8z" data-color="1"></path>
          <path fill="#4acdde" opacity=".4" d="M100 82.6l-60.5 35v11.9l60.5-35 60.5 35v5.4-17.3l-60.5-35z" data-color="1"></path>
          <path fill="#4acdde" opacity=".6" d="M100 94.5l-60.5 35v5.4l5.6 3.2 54.9-31.7 54.9 31.7 5.6-3.2v-5.4l-60.5-35z" data-color="1"></path>
          <path opacity=".8" fill="#4acdde" d="M45.1 138.1l12.1 7.1 42.8-24.8 42.8 24.8 12.1-7.1-54.9-31.7-54.9 31.7z" data-color="1"></path>
          <path fill="#4acdde" d="M57.2 145.2L100 170l42.8-24.8-42.8-24.8-42.8 24.8z" data-color="1"></path>
        </g>
      </svg>
    </span>
  );
}
