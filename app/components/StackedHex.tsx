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
  const defaultColors = ['#1e1e1e', '#3b3b3b', '#6f6f6f', '#8a8a8a', '#e6e6e6'];
  const c = colors && colors.length >= layers ? colors : defaultColors;

  const totalHeight = size + gap * (layers - 1);
  const scaleY = size / totalHeight;

  const clip = 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)';

  return (
    <span className={className} aria-hidden={ariaHidden}>
      <span
        style={{ display: 'inline-block', width: size, height: size, position: 'relative' }}
        aria-hidden={ariaHidden}
      >
        <span
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: size,
            height: totalHeight,
            transformOrigin: 'top left',
            transform: `scaleY(${scaleY})`,
            display: 'block',
          }}
        >
          {Array.from({ length: layers }).map((_, i) => {
            const idx = i; // 0-based: bottom is 0
            const translateY = gap * (layers - 1 - idx);
            const bg = c[idx] ?? defaultColors[idx % defaultColors.length];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  transform: `translateY(${translateY}px)`,
                  width: size,
                  height: size,
                  background: bg,
                  clipPath: clip,
                  borderRadius: 2,
                }}
              />
            );
          })}
        </span>
      </span>
    </span>
  );
}
