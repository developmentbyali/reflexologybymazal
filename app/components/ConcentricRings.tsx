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
  const defaultStops = [
    { c: '#000000', r: '0% 12%' },
    { c: '#1c1c1c', r: '13% 26%' },
    { c: '#444444', r: '27% 40%' },
    { c: '#8a8a8a', r: '41% 58%' },
    { c: '#d3d3d3', r: '59% 100%' },
  ];

  const stops = colors && colors.length
    ? colors.map((col, i) => `${col} ${defaultStops[i]?.r ?? ''}`).join(', ')
    : defaultStops.map(s => `${s.c} ${s.r}`).join(', ');

  const style: React.CSSProperties = {
    display: 'inline-block',
    width: size,
    height: size,
    borderRadius: '9999px',
    background: `radial-gradient(circle at 50% 50%, ${stops})`,
    filter: blur ? `blur(${blur}px)` : undefined,
  };

  return <span className={className} style={style} aria-hidden={ariaHidden} />;
}
