"use client";
import React, { useState } from "react";

type Testimonial = {
  text: string;
  author: string;
  color: string;
};

type TestimonialFormProps = {
  addTestimonial: (testimonial: Testimonial) => void;
};

export default function TestimonialForm({ addTestimonial }: TestimonialFormProps) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    rating: 3,
    review: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleRating = (rating: number) => {
    setForm((prev) => ({ ...prev, rating }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.review.trim()) {
      addTestimonial({
        text: `"${form.review}"`,
        author: `${form.firstName} ${form.lastName}`,
        color: form.rating >= 4 ? "#22994a" : "#8c3c2f"
      });
    }
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      rating: 3,
      review: "",
    });
  };

  return (
    <section className="bg-white py-16 px-4 flex flex-col items-center justify-center border border-gray-300 shadow-xl rounded-md">
      <form className="max-w-2xl w-full mx-auto" onSubmit={handleSubmit}>
  <h2 className="text-3xl font-serif text-center mb-8 text-black">Write your own review!</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          <div>
            <label className="block mb-2 font-serif text-black">First Name</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="w-full border-b border-[#2c3140] py-2 px-1 bg-transparent focus:outline-none text-black"
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-serif text-black">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="w-full border-b border-[#2c3140] py-2 px-1 bg-transparent focus:outline-none text-black"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          <div>
            <label className="block mb-2 font-serif text-black">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border-b border-[#2c3140] py-2 px-1 bg-transparent focus:outline-none text-black"
              required
            />
          </div>
          <div>
            <label className="block mb-2 font-serif text-black">Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border-b border-[#2c3140] py-2 px-1 bg-transparent focus:outline-none text-black"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3, 4, 5].map((star: number) => (
            <span
              key={star}
              onClick={() => handleRating(star)}
              className={`cursor-pointer text-3xl ${form.rating >= star ? "text-[#2c3140]" : "text-gray-300"}`}
            >&#9829;</span>
          ))}
          <span className="ml-2 font-serif text-black">
            {form.rating === 1 && "Pretty bad"}
            {form.rating === 2 && "Not so good."}
            {form.rating === 3 && "Good"}
            {form.rating === 4 && "Very good"}
            {form.rating === 5 && "Awesome"}
            {![1,2,3,4,5].includes(form.rating) && "Rate Us"}
          </span>
        </div>
        <div className="mb-8">
          <label className="block mb-2 font-serif text-black">Write your review here</label>
          <textarea
            name="review"
            value={form.review}
            onChange={handleChange}
            className="w-full border-b border-[#2c3140] py-2 px-1 bg-transparent focus:outline-none text-black"
            rows={3}
            required
          />
        </div>
        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-[#2c3140] text-white font-serif px-12 py-3 rounded-none text-lg"
          >
            Submit
          </button>
        </div>
      </form>
    </section>
  );
}
