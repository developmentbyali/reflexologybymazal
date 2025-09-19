// Footer.tsx

import Image from "next/image";

const Footer = () => (
  <footer className="w-full bg-white py-6 border-t border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-[60px] lg:px-[100px] xl:px-[150px] flex flex-col md:flex-row flex-wrap items-center justify-between gap-2 sm:gap-4">
      {/* Left: Copyright + Developed By and Logo */}
  <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
  <div className="flex flex-col text-gray-500 text-xs sm:text-sm md:text-base text-center md:text-left">
  <span>&copy; {new Date().getFullYear()} by Reflexology by Mazal.</span>
    <span className="text-[#3776d6] font-light leading-tight tracking-widest text-lg sm:text-xl md:text-2xl lg:text-[28px]" style={{ fontFamily: 'inherit' }}>Developed By</span>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <Image src="/images/footer-img.avif" alt="Couve Creative Logo" width={160} height={60} className="w-32 md:w-[260px] h-auto mt-1" />
        </div>
      </div>
      {/* Right: Social Icons */}
  <div className="flex flex-row gap-5 items-center md:items-start w-full md:w-auto justify-center md:justify-start mb-4 md:mb-[50px]">
        {/* Facebook */}
        <a href="#" aria-label="Facebook" className="text-black hover:text-[#3776d6] transition">
          <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg>
        </a>
        {/* Yelp */}
        <a href="#" aria-label="Yelp" className="text-black hover:text-[#d32323] transition">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <g>
              <path d="M12.7 2.1c-.3-.7-1.1-1.1-1.8-.8-.7.3-1.1 1.1-.8 1.8l2.2 6.1c.3.7 1.1 1.1 1.8.8.7-.3 1.1-1.1.8-1.8L12.7 2.1zM21.7 8.6c-.5-.5-1.3-.5-1.8 0l-4.7 4.7c-.5.5-.5 1.3 0 1.8.5.5 1.3.5 1.8 0l4.7-4.7c.5-.5.5-1.3 0-1.8zM8.6 2.3c-.5-.5-1.3-.5-1.8 0-.5.5-.5 1.3 0 1.8l4.7 4.7c.5.5 1.3.5 1.8 0 .5-.5.5-1.3 0-1.8L8.6 2.3zM2.1 12.7c-.7.3-1.1 1.1-.8 1.8.3.7 1.1 1.1 1.8.8l6.1-2.2c.7-.3 1.1-1.1.8-1.8-.3-.7-1.1-1.1-1.8-.8L2.1 12.7zM2.3 15.4c-.5.5-.5 1.3 0 1.8.5.5 1.3.5 1.8 0l4.7-4.7c.5-.5.5-1.3 0-1.8-.5-.5-1.3-.5-1.8 0l-4.7 4.7zM12.7 21.9c.3.7 1.1 1.1 1.8.8.7-.3 1.1-1.1.8-1.8l-2.2-6.1c-.3-.7-1.1-1.1-1.8-.8-.7.3-1.1 1.1-.8 1.8l2.2 6.1zM15.4 21.7c.5.5 1.3.5 1.8 0 .5-.5.5-1.3 0-1.8l-4.7-4.7c-.5-.5-1.3-.5-1.8 0-.5.5-.5 1.3 0 1.8l4.7 4.7z"/>
            </g>
          </svg>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
