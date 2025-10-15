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
      <div
        className="w-full"
        style={{
          backgroundImage: "url('/images/blog-bg.avif')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-[10%] pt-8 md:pt-[80px] pb-0">
          <div className="bg-white w-full max-w-[950px] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] pt-0 md:pt-4 pb-0 mb-0">
            <h1
              className="font-cinzel font-normal leading-tight m-0"
              style={{
                fontSize: '56px',
                color: '#0E3C53', 
                fontFamily: 'CinzelCustom, Cinzel, serif',
                padding: '0.5em 0.75em',
                display: 'inline-block',
                letterSpacing: '0.08em',
                textTransform: 'capitalize',
                fontWeight: 200,
                WebkitFontSmoothing: 'antialiased',
                MozOsxFontSmoothing: 'grayscale',
                opacity: 0.92,
                transform: 'translateZ(0)',
              }}
            >
              {title}
            </h1>
          </div>
        </div>
      </div>

      {/* Main content section */}
      <div className="main px-4 sm:px-6 md:px-8 bg-white mt-0 pt-0">
        <div
          className="bg-white w-full max-w-[950px] mx-auto py-2 md:py-4 "
          style={{
            fontFamily: "var(--font-geist-sans), 'Inter', Arial, sans-serif",
            fontWeight: 300,
            color: '#0E3C53',
          }}
        >
          {children}
        </div>
      </div>

      {/* Footer image */}
      <img
        className="w-full object-cover block shadow-md"
        style={{ height: '300px' }}
        src="/images/blog-bg2.avif"
        alt="Footer background"
      />
    </main>
  );
}
