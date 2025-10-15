"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Cinzel } from "next/font/google";

const cinzel = Cinzel({ subsets: ["latin"], weight: "400" });

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white py-4">
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="flex items-center gap-6 px-[10%]">
          {/* Left: logo only */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.svg" alt="Mazal logo" width={32} height={60} priority />
              <div className="leading-tight">
                <span
                  className={`${cinzel.className} text-[21px] block`}
                  style={{
                    letterSpacing: '0.2em',
                    background: 'transparent',
                    border: 0,
                    margin:0,
                    outline: 0,
                    padding: 0,
                    verticalAlign: 'baseline',
                    color: '#0e3c53',
                    fontFamily: 'Cinzel, serif',
                  }}
                >
                  Reflexology
                </span>
                <span className="text-[14px] font-sans font-light block" style={{ color: '#0e3c53', letterSpacing: '0.2em' }}>by Mazal</span>
              </div>
            </Link>
          </div>

          {/* spacer to push nav+CTA right */}
          <div className="flex-1" />

          {/* Right: navigation + CTA */}
          <div className="flex items-center gap-4">
            <ul className="hidden md:flex items-center gap-2">
              <li>
                <Link href="/" className="py-0 px-[10px] transition-colors" style={{ fontFamily: 'din-next-w01-light, sans-serif', fontSize: '14px', color: '#0e3c53', fontStretch: 'ultra-condensed', fontWeight: 300 }}>Home</Link>
              </li>
              <li className="relative group" tabIndex={0}>
                <span className="py-0 px-[10px] flex items-center gap-1 transition-colors cursor-pointer select-none group-hover:text-[#3776d6] group-focus-within:text-[#3776d6]" style={{ fontFamily: 'din-next-w01-light, sans-serif', fontSize: '14px', color: '#0e3c53', fontStretch: 'ultra-condensed', fontWeight: 300 }}>
                  Ailments
                </span>
                <ul
                  className="absolute left-1/2 -translate-x-1/2 top-full w-48 bg-white rounded-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 focus-within:opacity-100 focus-within:scale-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto focus-within:pointer-events-auto z-50 transition-all duration-200 ease-out py-2"
                  style={{ fontFamily: "var(--font-geist-sans), 'Inter', Arial, sans-serif", color: '#071e29' }}
                >
                  <li><Link href="/ailments/sciatica" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Sciatica</Link></li>
                  <li><Link href="/ailments/knee-pain" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Knee Pain</Link></li>
                  <li><Link href="/ailments/hip-pain" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Hip Pain</Link></li>
                  <li><Link href="/ailments/constipation" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Constipation</Link></li>
                  <li><Link href="/ailments/sinus" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Sinus</Link></li>
                  <li><Link href="/ailments/insomnia" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Insomnia</Link></li>
                  <li><Link href="/ailments/back-pain" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Back Pain</Link></li>
                  <li><Link href="/ailments/fibromyalgia" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Fibromyalgia</Link></li>
                  <li><Link href="/ailments/rheumatoid-arthritis" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Rheumatoid Arthritis</Link></li>
                  <li><Link href="/ailments/nausea" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Nausea</Link></li>
                  <li><Link href="/ailments/migraine" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Migraine</Link></li>
                  <li><Link href="/ailments/menstrual-cramps" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Menstrual Cramps</Link></li>
                </ul>
              </li>
              <li className="relative group" tabIndex={0}>
                <span className="py-0 px-[10px] flex items-center gap-1 transition-colors cursor-pointer select-none group-hover:text-[#3776d6] group-focus-within:text-[#3776d6]" style={{ fontFamily: 'din-next-w01-light, sans-serif', fontSize: '14px', color: '#0e3c53', fontStretch: 'ultra-condensed', fontWeight: 300 }}>
                  Zones
                </span>
                <ul
                  className="absolute left-1/2 -translate-x-1/2 top-full w-56 bg-white rounded-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 focus-within:opacity-100 focus-within:scale-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto focus-within:pointer-events-auto z-50 transition-all duration-200 ease-out py-2"
                  style={{ fontFamily: "var(--font-geist-sans), 'Inter', Arial, sans-serif", color: '#071e29' }}
                >
                  <li><Link href="/zones/ears" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Ear Reflexology</Link></li>
                  <li><Link href="/zones/hands" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition whitespace-nowrap">Hand Reflexology</Link></li>
                  <li><Link href="/zones/feet" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Foot Reflexology</Link></li>
                </ul>
              </li>
              <li className="relative group" tabIndex={0}>
                <span className="py-0 px-[10px] flex items-center gap-1 transition-colors cursor-pointer select-none group-hover:text-[#3776d6] group-focus-within:text-[#3776d6]" style={{ fontFamily: 'din-next-w01-light, sans-serif', fontSize: '14px', color: '#0e3c53', fontStretch: 'ultra-condensed', fontWeight: 300 }}>
                  About
                </span>
                <ul
                  className="absolute left-1/2 -translate-x-1/2 top-full w-40 bg-white rounded-xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 focus-within:opacity-100 focus-within:scale-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto focus-within:pointer-events-auto z-50 transition-all duration-200 ease-out py-2"
                  style={{ fontFamily: "var(--font-geist-sans), 'Inter', Arial, sans-serif", color: '#071e29' }}
                >
                 <li><Link href="/about" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">About</Link></li>
                 <li><Link href="/about/what-is-reflexology" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition whitespace-nowrap">What is Reflexology</Link></li>
                 <li><Link href="/about/testimonials" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Testimonials</Link></li>
                 <li><Link href="/about/blog" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Blog</Link></li>
                 <li><Link href="/about/contact" className="block px-6 py-0.5 text-[#071e29] text-sm hover:bg-[#eaf1fb] hover:text-[#3776d6] font-medium transition">Contact</Link></li>
                </ul>
              </li>
              <li>
                <Link href="/pricing" className="py-0 px-[10px] transition-colors" style={{ fontFamily: 'din-next-w01-light, sans-serif', fontSize: '14px', color: '#0e3c53', fontStretch: 'ultra-condensed', fontWeight: 300 }}>Pricing</Link>
              </li>
            </ul>

            <a
              href="tel:+18186202214"
              className="hidden md:inline-block px-5 py-2 rounded-lg font-semibold transition-colors border-2 border-[#0e3c53] bg-[#0e3c53] text-white hover:bg-white hover:text-[#0e3c53] hover:border-[#0e3c53]"
              style={{ fontFamily: 'din-next-w01-light, sans-serif', fontSize: '14px', fontStretch: 'ultra-condensed' }}
            >
              Call Now
            </a>

            {/* Mobile menu button */}
            <button
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-md border border-gray-200"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 7H20" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 12H20" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 17H20" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {open && (
          <div className="md:hidden bg-white border-t border-gray-100 z-50">
            <div className="px-6 py-5">
              <ul className="flex flex-col gap-2 text-base font-medium text-gray-800">
                <li>
                  <Link href="/" className="block py-3 px-3 rounded hover:bg-[#eaf1fb] transition" onClick={() => setOpen(false)}>
                    Home
                  </Link>
                </li>
                {/* Ailments Dropdown */}
                <li className="">
                  <details className="group">
                    <summary className="py-3 px-3 rounded cursor-pointer hover:bg-[#eaf1fb] transition flex items-center justify-between">
                      <span>Ailments</span>
                      <svg className="ml-2 w-4 h-4 text-[#3776d6] group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                    </summary>
                    <ul className="pl-4 py-2 flex flex-col gap-1 bg-[#f7faff] rounded-b">
                      <li><Link href="/ailments/sciatica" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Sciatica</Link></li>
                      <li><Link href="/ailments/knee-pain" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Knee Pain</Link></li>
                      <li><Link href="/ailments/hip-pain" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Hip Pain</Link></li>
                      <li><Link href="/ailments/constipation" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Constipation</Link></li>
                      <li><Link href="/ailments/sinus" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Sinus</Link></li>
                      <li><Link href="/ailments/insomnia" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Insomnia</Link></li>
                      <li><Link href="/ailments/back-pain" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Back Pain</Link></li>
                      <li><Link href="/ailments/fibromyalgia" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Fibromyalgia</Link></li>
                      <li><Link href="/ailments/rheumatoid-arthritis" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Rheumatoid Arthritis</Link></li>
                      <li><Link href="/ailments/nausea" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Nausea</Link></li>
                      <li><Link href="/ailments/migraine" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Migraine</Link></li>
                      <li><Link href="/ailments/menstrual-cramps" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Menstrual Cramps</Link></li>
                    </ul>
                  </details>
                </li>
                {/* Zones Dropdown */}
                <li className="">
                  <details className="group">
                    <summary className="py-3 px-3 rounded cursor-pointer hover:bg-[#eaf1fb] transition flex items-center justify-between">
                      <span>Zones</span>
                      <svg className="ml-2 w-4 h-4 text-[#3776d6] group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                    </summary>
                    <ul className="pl-4 py-2 flex flex-col gap-1 bg-[#f7faff] rounded-b">
                      <li><Link href="/zones/feet" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Feet</Link></li>
                      <li><Link href="/zones/hands" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Hands</Link></li>
                      <li><Link href="/zones/ears" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Ears</Link></li>
                    </ul>
                  </details>
                </li>
                {/* About Dropdown */}
                <li className="">
                  <details className="group">
                    <summary className="py-3 px-3 rounded cursor-pointer hover:bg-[#eaf1fb] transition flex items-center justify-between">
                      <span>About</span>
                      <svg className="ml-2 w-4 h-4 text-[#3776d6] group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                    </summary>
                    <ul className="pl-4 py-2 flex flex-col gap-1 bg-[#f7faff] rounded-b">
                      <li><Link href="/about" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>About</Link></li>
                      <li><Link href="/about/what-is-reflexology" className="block py-2 px-2 rounded hover:bg-[#eaf1fb] whitespace-nowrap" onClick={() => setOpen(false)}>What is Reflexology</Link></li>
                      <li><Link href="/about/testimonials" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Testimonials</Link></li>
                      <li><Link href="/about/blog" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Blog</Link></li>
                      <li><Link href="/about/contact" className="block py-2 px-2 rounded hover:bg-[#eaf1fb]" onClick={() => setOpen(false)}>Contact</Link></li>
                    </ul>
                  </details>
                </li>
                <li>
                  <Link href="/about/blog" className="block py-3 px-3 rounded hover:bg-[#eaf1fb] transition" onClick={() => setOpen(false)}>
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/about/contact" className="block py-3 px-3 rounded hover:bg-[#eaf1fb] transition" onClick={() => setOpen(false)}>
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="block py-3 px-3 rounded hover:bg-[#eaf1fb] transition" onClick={() => setOpen(false)}>
                    Pricing
                  </Link>
                </li>
                <li className="pt-2">
                  <a href="tel:+18186202214" className="block w-full text-center bg-[#0f4750] text-white px-4 py-3 rounded-lg font-semibold shadow hover:bg-[#3776d6] transition">Call Now</a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
