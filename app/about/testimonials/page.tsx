"use client";
import React, { useState } from "react";
import TestimonialSlider from "./TestimonialSlider";
import TestimonialForm from "./TestimonialForm";
export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([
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
  ]);

  const addTestimonial = (testimonial: any) => {
    setTestimonials((prev) => [...prev, testimonial]);
  };

  return (
    <>
      <section
        className="relative flex flex-col items-center justify-center h-[350px] md:h-[400px] w-full bg-cover bg-center"
        style={{
          backgroundImage: "url(/images/testimonial-hero.avif)",
        }}
      >
        <div className="absolute inset-0 bg-white/10" />
        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
          <h1
            className="text-[#29404b] text-4xl md:text-5xl font-serif font-normal text-center mb-4"
          >
            TESTIMONIALS
          </h1>
          <p
            className="text-[#29404b] text-2xl md:text-3xl font-sans text-center mb-2 font-light"
            style={{ fontStretch: 'condensed' }}
          >
            Hear what my clients have to say!
          </p>
          <span className="text-[#29404b] text-2xl font-serif">~</span>
        </div>
      </section>
      <TestimonialSlider testimonials={testimonials} />



      {/* External reviews links section */}
      <section className="w-full py-16 flex flex-col items-center justify-center" style={{ backgroundColor: '#cfe8ec' }}>
        <div className="max-w-4xl w-full px-4 text-center">
          <h3 className="text-2xl md:text-3xl text-[#29404b] font-sans mb-8">To see more raving reviews, check out my Yelp and Groupon page</h3>
          <div className="flex items-center justify-center gap-12">
            <img src="/images/testimonial-3-1.avif" alt="Groupon" className="w-32 md:w-40 lg:w-56" />
            <img src="/images/testimonial-3-2.avif" alt="Yelp" className="w-32 md:w-40 lg:w-56" />

          </div>
          
        </div>
      </section>
            <TestimonialForm addTestimonial={addTestimonial} />

    </>
  );
}
