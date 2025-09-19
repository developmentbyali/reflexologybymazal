"use client";
import React, { useState, useRef, useEffect } from "react";

type Testimonial = {
  text: string;
  author: string;
  color: string;
};

type TestimonialSliderProps = {
  testimonials?: Testimonial[];
  addTestimonial?: (testimonial: Testimonial) => void;
};

const initialTestimonials = [
  {
    text: `"Mazal is a very experienced masseuse. The reflexology session included hands, feet and - can you believe it - ears. I never realized ears, like feet reflect all of our body parts. Hands to feet to ears. By the time she was done I was comatose. I hope the reflexology session will help the carpel tunnel in my wrists. What a relaxing experience. I highly recommend her."`,
    author: "Julia, Groupon",
    color: "#8c3c2f"
  },
  {
    text: `“Mazal is a very knowledgeable professional with a very positive and friendly manners and attitude. Not only did she detect the weak points/parts of my body within the first few minutes through the treatment, she also gave recommendations as to what to do or eat to support them.”`,
    author: "Lusine, Groupon",
    color: "#22994a"
  }
];

export default function TestimonialSlider(props: TestimonialSliderProps) {
  const { testimonials: propTestimonials, addTestimonial } = props;
  const [testimonials, setTestimonials] = useState<Testimonial[]>(propTestimonials || initialTestimonials);
  const [current, setCurrent] = useState<number>(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (propTestimonials) setTestimonials(propTestimonials);
  }, [propTestimonials]);

  // Auto-slide every 10 seconds
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      handleNext();
    }, 10000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current, testimonials]);

  const handleNext = () => {
    setDirection('right');
    setTimeout(() => {
      setCurrent((prev: number) => (prev + 1) % testimonials.length);
      setDirection(null);
    }, 300);
  };

  const handlePrev = () => {
    setDirection('left');
    setTimeout(() => {
      setCurrent((prev: number) => (prev - 1 + testimonials.length) % testimonials.length);
      setDirection(null);
    }, 300);
  };

  return (
  <section className="flex flex-col items-center justify-center py-8 px-4 bg-[#222] h-[520px] md:h-[480px]" style={{minHeight: '420px'}}>
      <div className="max-w-2xl w-full mx-auto relative flex items-center px-2 md:px-0">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          className="absolute md:left-[-60px] left-4 top-1/2 -translate-y-1/2 bg-transparent md:bg-transparent p-2 md:p-0 rounded-full touch-manipulation"
          aria-label="Previous testimonial"
        >
          <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="20,8 12,16 20,24" stroke="#e6e6e6" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="w-full overflow-hidden">
          <div className="text-center text-white font-serif text-base md:text-lg mb-2">WHAT PEOPLE SAY</div>
          <div className="border-t border-white w-28 md:w-32 mx-auto mb-6" />
          <div
            className={`rounded-md shadow-lg p-6 md:p-8 text-center text-white font-serif text-base md:text-lg h-80 md:h-64 min-h-[260px] transition-transform duration-300 ease-in-out ${
              direction === 'right' ? 'translate-x-full opacity-0' : direction === 'left' ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'
            }`}
            style={{ background: testimonials[current].color, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <p className="mb-4 md:mb-6 text-sm md:text-base px-4 md:px-0">{testimonials[current].text}</p>
            <div className="text-right italic text-sm md:text-base">— {testimonials[current].author}</div>
          </div>
          <div className="flex justify-center items-center mt-6">
            <div className="flex gap-2">
              {testimonials.map((_: Testimonial, idx: number) => (
                <span
                  key={idx}
                  className={`h-2 w-2 rounded-full inline-block ${idx === current ? "bg-white" : "bg-gray-500"}`}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Right Arrow */}
        <button
          onClick={handleNext}
          className="absolute md:right-[-60px] right-4 top-1/2 -translate-y-1/2 bg-transparent p-2 md:p-0 rounded-full touch-manipulation"
          aria-label="Next testimonial"
        >
          <svg width="34" height="34" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="12,8 20,16 12,24" stroke="#e6e6e6" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
