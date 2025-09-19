// This file has been renamed to PostLayout.tsx. Please refer to the new file.
import React from "react";

interface PostLayoutProps {
  title: string;
  children: React.ReactNode;
}

export default function PostLayout({ title, children }: PostLayoutProps) {
  return (
    <main className="bg-[#f7f7f7] min-h-screen">
      {/* Header section with background image */}
      <div className="w-full" style={{backgroundImage: "url('/images/blog-bg.avif')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className="flex flex-col items-center justify-center px-[10%] pt-[200px] pb-0">
          <div className="bg-white w-full px-[10%] pt-[100px] pb-0 mb-0">
            <h1 className="font-cinzel text-4xl md:text-5xl text-[#1a4150] font-bold leading-tight m-0">{title}</h1>
          </div>
        </div>
      </div>
      {/* Main content section */}
      <div className="main px-[10%] bg-white mt-0 pt-0">
        <div className="bg-white w-full px-[10%] py-[100px] pt-10">
          {children}
        </div>
      </div>
      {/* Footer image */}
      <img
        className="w-full object-cover block shadow-md"
        style={{height: '300px'}}
        src="/images/blog-bg.avif"
        alt="Footer background"
      />
    </main>
  );
}
