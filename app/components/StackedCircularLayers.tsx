import React from 'react';

interface StackedCircularLayersProps {
  size?: number; // width in px
  className?: string;
  ariaLabel?: string;
}

const VIEWBOX = { x: 30, y: 30, w: 140, h: 140 };

export default function StackedCircularLayers({ size = 40, className = '', ariaLabel = 'stacked circular layers' }: StackedCircularLayersProps) {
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
        <path d="M97.5 96.1c27.4 0 51.4 15 64.1 37.2 5.3-10 8.4-21.2 8.4-33.3 0-38.6-31.4-70-70.1-70S30 61.4 30 100c0 10.3 2.3 20.1 6.3 28.8C49.4 109.2 72 96.1 97.5 96.1z" fill="#cfcfcf" opacity=".2" />
        <path d="M97.5 105.8c25.5 0 47.8 12.9 61.2 32.3 1-1.6 2.1-3.2 2.9-5C148.8 110.9 124.8 96 97.5 96c-25.6 0-48 12.9-61.4 32.7.8 1.9 1.8 3.9 2.9 5.6 13.5-17.2 34.8-28.5 58.5-28.5z" fill="#bdbdbd" opacity=".4" />
        <path d="M97.5 105.8c-23.8 0-44.9 11.3-58.5 28.6 1.3 2.3 2.6 4.3 4.2 6.4 12.9-15.8 32.4-25.7 54.3-25.7 23.4 0 44.1 11.4 56.9 29.1 1.6-1.9 3.1-3.9 4.3-6-13.2-19.5-35.8-32.4-61.2-32.4z" fill="#9f9f9f" opacity=".6" />
        <path d="M97.5 115.3c-21.9 0-41.4 10-54.3 25.7 1.1 1.6 2.4 3.2 3.7 4.7 12.9-13.2 30.8-21.6 50.6-21.6 21.3 0 40.3 9.5 53.2 24.3 1.3-1.3 2.6-2.7 3.7-4.2-12.8-17.5-33.4-28.9-56.9-28.9z" fill="#6f6f6f" opacity=".8" />
        <path d="M97.5 124.1c-19.8 0-37.9 8.2-50.6 21.6C59.8 160.5 78.8 170 100 170c19.8 0 37.9-8.2 50.6-21.6-12.9-14.8-31.9-24.3-53.1-24.3z" fill="#2f2e2e" />
      </g>
    </svg>
  );
}
