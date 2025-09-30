import React from 'react';

interface StackedTriangleLayersProps {
  size?: number; // width in px
  className?: string;
  ariaLabel?: string;
}

const VIEWBOX = { x: 25, y: 33, w: 150, h: 134 };

export default function StackedTriangleLayers({ size = 40, className = '', ariaLabel = 'stacked triangle layers' }: StackedTriangleLayersProps) {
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
        <path opacity=".2" fill="#c0c0c0" d="M100 33L25 167h150L100 33z" data-color="1" />
        <path fill="#adadad" opacity=".3" d="M116.5 62.6L58.1 167H175L116.5 62.6z" data-color="1" />
        <path fill="#adadad" opacity=".3" d="M83.5 62.6L25 167h116.9L83.5 62.6z" data-color="1" />
        <path opacity=".4" fill="#8b8b8b" d="M133.1 92.2L91.3 167H175l-41.9-74.8z" data-color="1" />
        <path opacity=".4" fill="#8b8b8b" d="M149.6 121.7L124.2 167H175l-25.4-45.3z" data-color="1" />
        <path opacity=".4" fill="#8b8b8b" d="M66.9 92.2L25 167h83.7L66.9 92.2z" data-color="1" />
        <path opacity=".4" fill="#8b8b8b" d="M50.4 121.7L25 167h50.8l-25.4-45.3z" data-color="1" />
        <path fill="#6f6f6f" d="M166.1 151.1l-8.9 15.9H175l-8.9-15.9z" data-color="1" />
        <path fill="#6f6f6f" d="M33.9 151.1L25 167h17.8l-8.9-15.9z" data-color="1" />
        <path fill="#6f6f6f" d="M124.2 167h17.7l-8.8-15.9-8.9 15.9z" data-color="1" />
        <path fill="#6f6f6f" d="M91.3 167h17.4l-8.7-15.6-8.7 15.6z" data-color="1" />
        <path fill="#6f6f6f" d="M58.1 167h17.7l-8.9-15.9-8.8 15.9z" data-color="1" />
      </g>
    </svg>
  );
}
