// Footer.tsx

import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faYelp } from '@fortawesome/free-brands-svg-icons';

const Footer = () => (
  <footer className="w-full bg-white py-6 border-t border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-[60px] lg:px-[100px] xl:px-[150px] flex flex-col md:flex-row flex-wrap items-center justify-between gap-2 sm:gap-4">
      {/* Left: Copyright + Developed By and Logo */}
  <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
  <div className="flex flex-col text-gray-500 text-xs sm:text-sm md:text-base text-center md:text-left" style={{ fontFamily: 'Raleway, sans-serif' }}>
  <span>&copy; {new Date().getFullYear()} by Reflexology by Mazal.</span>
  <span className="text-[#3776d6] font-light leading-tight tracking-normal text-lg sm:text-xl md:text-2xl lg:text-[28px]">Developed By</span>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <Image src="/images/footer-img.avif" alt="Couve Creative Logo" width={100} height={40} className="w-20 md:w-[160px] h-auto mt-1" />
        </div>
      </div>
      {/* Right: Social Icons */}
  <div className="flex flex-row gap-5 items-center md:items-start w-full md:w-auto justify-center md:justify-start mb-4 md:mb-[50px]">
        {/* Facebook */}
        <a href="https://www.facebook.com/pages/Reflexology-By-Mazal/292594827770076" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-black hover:text-[#3776d6] transition">
          <FontAwesomeIcon icon={faFacebookF} style={{ fontSize: 18 }} />
        </a>
        {/* Yelp */}
        <a href="https://www.yelp.com/biz/reflexology-by-mazal-woodland-hills" target="_blank" rel="noopener noreferrer" aria-label="Yelp" className="text-black hover:text-[#d32323] transition">
          <FontAwesomeIcon icon={faYelp} style={{ fontSize: 18 }} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
