"use client";
import React, { useState, useEffect, useRef } from 'react';

const images = [
  {
    src: '/images/sec-4-slider1.avif',
    alt: 'Slider Image 1',
    caption: 'Slider Image 1',
  },
  {
    src: '/images/sec-4-slider2.avif',
    alt: 'Slider Image 2',
    caption: 'Slider Image 2',
  },
  {
    src: '/images/sec-4-slider3.avif',
    alt: 'Slider Image 3',
    caption: 'Slider Image 3',
  },
  {
    src: '/images/sec-4-slider4.avif',
    alt: 'Slider Image 4',
    caption: 'Slider Image 4',
  },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  // Clone first image for seamless loop
  const slides = [...images, images[0]];

  // Auto-advance and seamless loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Snap to first slide after transition ends
  useEffect(() => {
    const handleTransitionEnd = () => {
      if (current === images.length) {
        setIsTransitioning(false);
        setCurrent(0);
        // After resetting, re-enable transition for next move
        setTimeout(() => setIsTransitioning(true), 20);
      }
    };
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener('transitionend', handleTransitionEnd);
    }
    return () => {
      if (slider) slider.removeEventListener('transitionend', handleTransitionEnd);
    };
  }, [current, images.length]);

  return (
    <div className="w-full flex flex-col items-center justify-center py-8">
      <div
        className="relative w-full bg-gray-100 rounded overflow-hidden mx-auto"
        style={{ maxWidth: '925px', maxHeight: '490px', width: '100%', height: '100%' }}
      >
        <div
          ref={sliderRef}
          className={`flex h-full ${isTransitioning ? 'transition-transform duration-700' : ''}`}
          style={{
            width: `${slides.length * 100}%`,
            transform: `translateX(-${current * (100 / slides.length)}%)`,
            transition: isTransitioning ? 'transform 0.7s' : 'none',
          }}
        >
          {slides.map((img, idx) => {
            // Show caption for the visible image (handle seamless loop)
            let showCaption = false;
            if (current === images.length && idx === slides.length - 1) {
              showCaption = true; // Show caption for the clone when looping
            } else if (idx === current) {
              showCaption = true;
            }
            return (
              <div key={img.src + idx} className="w-full h-full flex-shrink-0 flex-grow-0 relative" style={{ width: `${100 / slides.length}%` }}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
                {/* Visually hidden alt text for accessibility */}
                <span className="sr-only">{img.alt}</span>
                {showCaption && (
                  <div className="absolute left-0 bottom-0 w-full bg-black/20 text-white p-4">
                    <div className="font-semibold text-lg">{img.caption}</div>
                    <div className="text-sm opacity-90">{img.alt}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
