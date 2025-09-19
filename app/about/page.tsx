
"use client";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [imgVisible, setImgVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setImgVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);
  return (
    <main className="bg-white mt-[100px] mb-[100px] px-4 sm:px-8 max-w-[850px] mx-auto">
      {/* Responsive top section: image left, text right on desktop; stacked on mobile */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 items-stretch justify-center gap-8 md:gap-4 m-0 py-[10px] h-full">
        {/* Text */}
        <div className="w-full flex flex-col text-left items-center md:items-start justify-center h-full">
          <h2 className="font-cinzel text-center md:text-left uppercase text-[22px] xs:text-[26px] sm:text-[30px] md:text-[37px] font-normal tracking-[.04em] mb-3 text-[#1a4150]">
            about
            <br className="hidden md:block" />me
          </h2>
          <div className="text-2xl sm:text-3xl text-[#1a4150] mb-4 text-center md:text-left">~</div>
          <p className="text-center md:text-left mb-3 font-light leading-tight text-[14px] sm:text-[15px] font-sans text-[#1a4150]">
            Mazal Eliezer holds the title of a certified reflexologist, recognized by the State of California. Her journey commenced at The American Academy of Reflexology in Culver City in 2010, where she acquired the skills to address various health issues through pressure points on the hands, feet, and ears. Seeking further expertise, she pursued two advanced courses, focusing on fibromyalgia, hypertension, and Parkinson's disease.
          </p>
          <p className="text-center md:text-left font-light leading-tight text-[14px] sm:text-[15px] font-sans text-[#1a4150]">
            Mazal's path took root around 18 years ago, sparked by her son's struggle. At just two years old, he faced a limping issue and balance problems. Seeking guidance from a family member versed in alternative medicine, Mazal began applying pressure points to her son's feet each night. Within weeks, the positive results were clear: her son regained a steady gait, marking a notable improvement. This experience prompted her to delve deeper into the world of healing touch and set her on the course of aiding others in need.
          </p>
        </div>
        {/* Image with animation */}
        <div className="w-full flex items-center justify-center mb-6 md:mb-0 h-full">
          <img
            src="/images/aboutMe.avif"
            alt="Reflexology session"
            className={`w-full h-full rounded object-cover transition-all duration-700 ease-out ${imgVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
            draggable="false"
          />
        </div>
      </section>
      {/* Responsive bottom section: text only, full width */}
      <section className="w-full flex flex-col items-center justify-center">
        <div className="w-full ">
          <p className="text-[14px] sm:text-[15px] text-center md:text-left text-[#1a4150] leading-tight">
            With an inherent understanding of the mind-body connection, Mazal has become a source of relief for numerous individuals. Her sessions are known to alleviate stress, reduce pain, ease sinus congestion, enhance digestion, and improve joint function. She believes that a relaxed body facilitates a focused mind, enabling individuals to approach their daily lives with heightened efficiency.
          </p>
          <p className="text-[14px] sm:text-[15px] text-center md:text-left text-[#1a4150] leading-tight">
            Mazal Eliezer's journey underscores the transformative potential of the human touch. What began as a mother's intuitive response has blossomed into a purposeful endeavor, dedicated to promoting holistic well-being through the art of healing touch.
          </p>
        </div>
      </section>
    </main>
  );
}
