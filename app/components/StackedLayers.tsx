import React from 'react';

interface StackedLayersProps {
  size?: number; // width in px
  className?: string;
  ariaLabel?: string;
  color?: string;
}

const VIEWBOX = { x: 31, y: 43.5, w: 140, h: 113 };

export default function StackedLayers({ size = 45, className = '', ariaLabel = 'stacked layers', color = '#2f2e2e' }: StackedLayersProps) {
  const height = Math.round((size * VIEWBOX.h) / VIEWBOX.w);

  return (
    <svg
      width={size}
      height={height}
      viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}`}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={ariaLabel}
      className={className}
    >
      <g>
        <path fill={color} opacity=".3" d="M31 112.2l70.3 31.4 69.7-31-69.7-33L31 112.2z" data-color="1" />
        <path fill={color} opacity=".2" d="M31 125l70.3 31.5 69.7-31.1-69.7-33L31 125z" data-color="1" />
        <path fill={color} opacity=".5" d="M31 100.3l70.3 31.5 69.7-31.1-69.7-33L31 100.3z" data-color="1" />
        <path fill={color} opacity=".7" d="M31 88.5l70.3 31.5L171 88.9l-69.7-33L31 88.5z" data-color="1" />
        <path fill={color} d="M31 76.1l70.3 31.5L171 76.5l-69.7-33L31 76.1z" data-color="1" />
      </g>
    </svg>
  );
}
