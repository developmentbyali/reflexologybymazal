import React from 'react';

type Props = {
  size?: number; // px
  blur?: number; // px
  className?: string;
  colors?: string[]; // optional custom gradient stops (colors only)
  ariaHidden?: boolean;
};

export default function ConcentricRings({
  size = 40,
  blur = 1.5,
  className,
  colors,
  ariaHidden = true,
}: Props) {
  // Keep height calculation consistent with other components that use a 140x140 viewBox
  const VIEWBOX = { w: 140, h: 140 };
  const height = Math.round((size * VIEWBOX.h) / VIEWBOX.w);

  const isDecorative = !!ariaHidden;

  return (
    <svg
      width={size}
      height={height}
      preserveAspectRatio="xMidYMid meet"
      data-bbox="30 30 140 140"
      viewBox="30 30 140 140"
      xmlns="http://www.w3.org/2000/svg"
      data-type="color"
      role={isDecorative ? 'presentation' : 'img'}
      aria-hidden={isDecorative}
      aria-label={isDecorative ? undefined : 'concentric rings'}
      className={className}
    >
      <defs>
        <style>{`[data-color="1"] { fill: #000000; }`}</style>
      </defs>
      <g>
        <path fill="#000000" opacity=".2" d="M170 100c0 38.66-31.34 70-70 70s-70-31.34-70-70 31.34-70 70-70 70 31.34 70 70z" data-color="1"></path>
        <path fill="#000000" opacity=".3" d="M160.1 100c0 33.192-26.908 60.1-60.1 60.1S39.9 133.192 39.9 100 66.808 39.9 100 39.9s60.1 26.908 60.1 60.1z" data-color="1"></path>
        <path fill="#000000" opacity=".5" d="M150 100c0 27.614-22.386 50-50 50s-50-22.386-50-50 22.386-50 50-50 50 22.386 50 50z" data-color="1"></path>
        <path opacity=".6" fill="#000000" d="M140 100c0 22.091-17.909 40-40 40s-40-17.909-40-40 17.909-40 40-40 40 17.909 40 40z" data-color="1"></path>
        <path fill="#000000" d="M124.942 93.013c3.86 13.773-4.177 28.068-17.95 31.928-13.773 3.86-28.069-4.176-31.929-17.95-3.86-13.773 4.177-28.068 17.95-31.928 13.773-3.86 28.068 4.176 31.929 17.95z" data-color="1"></path>
      </g>
    </svg>
  );
}
