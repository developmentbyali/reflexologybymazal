
import Image from "next/image";
import Link from "next/link";
import ImageSlider from "./components/ImageSlider";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Hero Section - full-bleed background image (video code commented for future use) */}
  <section className="relative w-full overflow-hidden h-[530px]">
        {/* Fixed background image using CSS */}
        <div
          className="absolute inset-0 w-full h-full bg-center bg-cover z-0"
          style={{
            backgroundImage: 'url(/images/hero-bg.avif)',
          }}
          aria-label="Reflexology background"
        />
        {/* Hero content constrained to page padding (10% each side) */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-2 sm:px-4 md:px-[10%] max-w-[1100px] mx-auto py-8 sm:py-12 md:py-[80px]">
          <h1 className="font-cinzel text-[#0f3d2e] font-normal leading-tight text-[20px] xs:text-[24px] sm:text-[30px] md:text-[40px] lg:text-[54px] mb-4 sm:mb-6 text-center">
            Unlock the Secret to Pain Relief<br className="block md:hidden" /> With Reflexology by Mazal
          </h1>
          <svg height="8" className="mx-auto block mb-8 text-[#0f3d2e]" preserveAspectRatio="xMidYMid meet" data-bbox="-98.5 170.5 197 59" xmlns="http://www.w3.org/2000/svg" viewBox="-98.5 170.5 197 59" role="img" aria-label="Squiggly Line on Reflexology Website">
            <g>
              <path d="M88.1 170.5c-.1.9-.3 1.7-.4 2.5-1.3 8.5-4.1 16.3-10.6 22.4-8.2 7.7-18.2 9.6-28.8 7.4-6.4-1.3-12.8-3.6-18.9-6C19.6 193-5.2 183-7.9 181.9c-11.8-4.7-23.5-9.5-36.4-10.6-11.4-1-22 1.2-31.5 8-11.3 8.2-17.5 19.6-20.2 33-1.1 5.6-1.7 11.4-2.5 17.2h10.4c.1-.9.3-1.7.4-2.5 1.3-8.5 4.1-16.3 10.6-22.4 8.2-7.7 18.2-9.6 28.8-7.4 6.4 1.3 12.8 3.6 18.9 6 9.8 3.8 34.6 13.8 37.3 14.9 11.8 4.7 23.5 9.5 36.4 10.6 11.4 1 22-1.2 31.5-8 11.3-8.1 17.5-19.5 20.2-33 1.1-5.6 1.7-11.4 2.5-17.2H88.1z" fill="currentColor"></path>
            </g>
          </svg>
          <p className="font-cinzel mt-4 mb-2 text-[14px] xs:text-[16px] sm:text-[18px] md:text-[22px] lg:text-[28px] text-white text-center">
            schedule an appointment today!<br />
            call (818) 620-2214
          </p>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 flex flex-col ">
        {/* Improve Quality Section */}
        <section className="w-full py-5 sm:py-14 md:py-8 bg-white flex flex-col items-center justify-center px-2 sm:px-4">
          <h2
            className="font-cinzel text-center uppercase w-full text-[28px] sm:text-[36px] md:text-[38px] lg:text-[48px] text-[#1a4150] font-normal tracking-[.04em] mb-4"
          >
            <span className="hidden sm:inline whitespace-nowrap">Improve your Quality of Life</span>
            <span className="sm:hidden">Improve your<br />Quality of Life</span>
          </h2>
          <p
            className="max-w-3xl mx-auto text-center mb-6 sm:mb-8 text-[15px] xs:text-[17px] sm:text-[18px]"
            style={{
              color: '#1a4150',
              fontWeight: 400,
              lineHeight: 1.7,
            }}
          >
            Are you living with pain? At Reflexology by Mazal, we specialize in reflexology - a proven natural and holistic solution to relieve, manage, and prevent it. Our dedicated team of certified reflexologists assists in creating an atmosphere of well-being and vitality without discomfort or pain, offering <b style={{ fontWeight: 600 }}>reflexology for pain relief</b> management.
          </p>
          <Link href="/about/contact" className="inline-block">
            <button
              className="font-sans border border-[#1a4150] text-[#1a4150] px-5 py-2 sm:px-8 sm:py-3 rounded bg-white hover:bg-[#0f3d2e] hover:text-white transition text-base sm:text-lg"
            >
              Request an Appointment
            </button>
          </Link>
        </section>

        {/* Make Every Treatment Unforgettable Section */}
        <section className="w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 py-10 sm:py-14 md:py-16 bg-white px-2 sm:px-4">
          {/* Left: Text */}
          <div className="flex-1 flex flex-col items-center max-w-xl px-2 sm:px-4 mb-8 md:mb-0">
            <h2
              className="font-cinzel text-center uppercase text-[28px] sm:text-[32px] md:text-[37px] text-[#1a4150] font-normal tracking-[.04em] mb-3"
            >
              <span className="hidden sm:inline">MAKE EVERY<br />TREATMENT<br />UNFORGETTABLE</span>
              <span className="sm:hidden">MAKE EVERY TREATMENT<br />UNFORGETTABLE</span>
            </h2>
            <div className="text-2xl sm:text-3xl text-[#1a4150] mb-4 text-center">~</div>
            <p
              className="text-center mb-6 md:mb-8 text-[#1a4150] font-light leading-snug max-w-[300px] text-[15px] font-sans"
            >
              Relieve stress through a unique and transformative reflexology session with Mazal. Treating issues from acute back pain to difficulty sleeping to arthritis by stimulating the nervous system. Applied pressure to the feet, hands, and ears allow recirculation of blood through the body pinpointing nerve endings.
            </p>
            <Link href="/about" className="inline-block">
              <button
                className="font-sans border border-[#1a4150] text-[#1a4150] px-4 py-2 sm:px-6 sm:py-2 rounded bg-white hover:bg-[#0f3d2e] hover:text-white transition text-sm sm:text-base mx-auto"
              >
                Read more
              </button>
            </Link>
          </div>
          {/* Right: Image */}
          <div className="flex items-start sm:px-4">
            <img
              src="/images/sec-2.avif"
              alt="Reflexology treatment"
              className="rounded object-cover w-full max-w-[320px] sm:max-w-[400px] md:max-w-[480px] min-w-[160px] min-h-[160px] h-auto"
              draggable="false"
            />
          </div>
        </section>

        {/* Discover the Power of Reflexology Section */}
        <section className="w-full flex flex-col sm:flex-col md:flex-row items-stretch justify-center gap-6 sm:gap-10 md:gap-8 bg-white px-2 sm:px-6 md:px-4 min-h-[min(600px,80vh)] mb-[10px]">
          {/* Left: Image */}
          <div className="flex-1 flex items-center justify-center max-w-2xl mb-6 md:mb-0">
            <img
              src="/images/sec-3.avif"
              alt="Reflexology session"
              className="rounded object-cover w-full max-w-[340px] xs:max-w-[400px] sm:max-w-[520px] md:max-w-[700px] min-w-[160px] min-h-[160px] sm:min-w-[220px] sm:min-h-[220px] md:min-w-[260px] md:min-h-[260px] h-auto"
              draggable="false"
            />
          </div>
          {/* Right: Text */}
          <div className="flex-1 flex flex-col max-w-2xl px-2 sm:px-4 md:px-8 text-left items-center md:items-start justify-center">
            <h2
              className="font-cinzel text-center md:text-left uppercase text-[22px] xs:text-[26px] sm:text-[30px] md:text-[37px] text-[#1a4150] font-normal tracking-[.04em] mb-3"
            >
              Discover the Power<br className="hidden md:block" />of Reflexology
            </h2>
            <div className="text-2xl sm:text-3xl text-[#1a4150] mb-4 text-center md:text-left">~</div>
            <p
              className="text-center md:text-left mb-3 text-[#1a4150] font-light leading-snug text-[15px] sm:text-[16px] font-sans"
            >
              Imagine a world free from chronic pain. We strive to make this vision come true! Reflexology is a noninvasive, drug-free therapy that targets specific pressure points on the feet, hands, and ears that connect all areas of your body – stimulating these reflex points triggers your body’s natural ability to heal itself.
            </p>
            <p
              className="text-center md:text-left mb-6 text-[#1a4150] font-light leading-snug text-[15px] sm:text-[16px] font-sans"
            >
              Our skilled and certified reflexologists use gentle touch techniques to pinpoint and ease areas of tension, stress, or discomfort in your body. If you’re living with chronic pain, acute injuries, or everyday aches – <b className="font-semibold text-[#1a4150]">reflexology for pain relief</b> could provide just the relief you’ve been needing! Reflexology works on the principle that different reflex points in feet, hands, and ears correspond with specific parts of our bodies.
            </p>
          </div>
        </section>

        {/* Reflexology Benefits Section */}
        <section className="w-full flex flex-col md:flex-row items-stretch justify-center gap-2 bg-white px-2 sm:px-4">
          <div className="flex-1 min-h-full flex flex-col  px-2 sm:px-4 justify-center">
            <p className="mb-3 text-[15px] sm:text-[16px] text-gray-800">
              By applying pressure to these points, we can trigger your body’s natural healing mechanisms to release tension and relieve pain. This noninvasive therapy approach suits people of all ages and can complement existing pain management strategies.
              Chronic Pain Redefined Pain can be overwhelming, but you don’t have to bear it alone. We take an integrated approach to <b className="font-semibold text-[#1a4150]">reflexology for pain management</b> through reflexology sessions tailored specifically for each client and targeting the sources of discomfort. We aim to work harmoniously with your body by helping you maintain balance and vitality for maximum comfort.
            </p>
            <p className="mb-2 text-[15px] sm:text-[16px] text-gray-800">
              Our clients have experienced remarkable results when it comes to managing various pain conditions, including:
            </p>
            <ul className="list-disc pl-6 mb-4 text-[15px] sm:text-[16px] text-gray-800">
              <li>Back Pain</li>
              <li>Migraines</li>
              <li>Headaches</li>
              <li>Arthritis</li>
              <li>Fibromyalgia</li>
              <li>Sports Injuries</li>
              <li>Stress and Anxiety-Related Pain</li>
            </ul>
            <p className="mb-2 text-[15px] sm:text-[16px] text-gray-800">
              Let us be your partner on your path towards pain-free living.
            </p>
            <p className="text-[15px] sm:text-[16px] text-gray-800">
              Reflexology by Mazal has highly trained and experienced reflexologists who understand your needs and tailor the <b className="font-semibold text-[#1a4150]">reflexology for pain management</b> treatment plans to address your particular pain issues. Our experts work closely with you to identify the source of discomfort and provide targeted relief. Reflexology offers an organic yet cost-effective solution to managing daily stresses like chronic pain or post-surgery discomfort effectively!
            </p>
          </div>
        </section>

        {/* Image Slider Section */}
        <section className="w-full flex flex-col items-center justify-center bg-white px-2 sm:px-4 py-8">
          <ImageSlider />
        </section>

      </div>

      {/* Prevent Pain and Stress Section */}
      <section className="w-full">
        {/* Mobile: background image with opacity and overlayed content */}
        <div className="relative flex md:hidden justify-center items-center min-h-[350px] bg-[#0f3d2e]">
          <img
            src="/images/sec-5.avif"
            alt="Reflexology foot massage background"
            className="absolute inset-0 w-full h-full object-cover opacity-60 z-0"
            draggable="false"
          />
          <div className="absolute inset-0 w-full h-full bg-white/60 z-10"></div>
          <div className="relative z-20 w-full flex flex-col items-center justify-center px-2 sm:px-8 py-10 max-w-2xl mx-auto">
            <h2 className="font-cinzel text-[22px] xs:text-[26px] sm:text-[32px] text-[#1a4150] font-normal tracking-[.04em] mb-4 sm:mb-6 leading-tight text-center">
              Prevent Pain and Stress<br />With Reflexology
            </h2>
            <div className="font-sans text-[15px] sm:text-[16px] text-[#2F2E2E] leading-relaxed font-normal text-center">
              <p className="mb-4">
                Experience Reflexology by Mazal's transformative power of reflexology to reduce stress and tension and take control of your health and happiness with <b className="font-semibold">reflexology pain prevention</b> programs. By promoting overall health and well-being, you can reduce the risk of pain and discomfort before they arise. Our reflexology sessions offer not only reactive solutions for discomfort but also proactive ones that promote balance and wellness.<br />
                Take the first step toward a happier and pain-free future today by scheduling your reflexology session – your body deserves it, and so do you!
              </p>
              <p className="mb-4">
                Reach out to us now so we can start you on this path to optimal well-being. The journey towards pain relief, effective pain management, and prevention starts here at Reflexology by Mazal.
              </p>
              <p>
                Book your <b className="font-semibold">reflexology pain prevention session</b> and start moving in a more pain-free direction!
              </p>
            </div>
          </div>
        </div>
        {/* Desktop: side-by-side layout, image on right */}
  <div className="hidden md:block w-full" style={{ padding: '5%', boxSizing: 'border-box', backgroundImage: "url('/images/sec-5-bg.avif')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="flex w-full bg-white" style={{ boxSizing: 'border-box' }}>
            <div className="w-[70%]" style={{ padding: '100px', boxSizing: 'border-box', background: '#f8f8f8', borderRadius: '16px' }}>
              <h2 className="font-cinzel text-[36px] text-[#1a4150] mb-6">Prevent Pain and Stress<br />With Reflexology</h2>
              <div className="font-sans text-[14px] text-[#2F2E2E] leading-relaxed">
                <p className="mb-6">Experience Reflexology by Mazal's transformative power of reflexology to reduce stress and tension and take control of your health and happiness with <b className="font-semibold">reflexology pain prevention</b> programs. By promoting overall health and well-being, you can reduce the risk of pain and discomfort before they arise. Our reflexology sessions offer not only reactive solutions for discomfort but also proactive ones that promote balance and wellness.</p>

                <p className="mb-6">Take the first step toward a happier and pain-free future today by scheduling your reflexology session - your body deserves it, and so do you!!</p>

                <p className="mb-6">Reach out to us now so we can start you on this path to optimal well-being.</p>

                <p className="mb-6">The journey towards pain relief, effective pain management, and prevention starts here at Reflexology by Mazal.</p>

                <p>Book your <b className="font-semibold">reflexology pain prevention session</b> and start moving in a more pain-free direction!</p>
              </div>
            </div>
            <div className="w-[30%] flex items-center justify-center" style={{ backgroundColor: 'aqua' }}>
              <Image src="/images/sec-5.avif" alt="Section 5" width={400} height={400} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }} />
            </div>
          </div>
        </div>
  
      </section>

      {/* Opening Hours & Location Section */}
      <section className="bg-white py-20">

        <div className="max-w-[900px] mx-auto text-center">
          <h2 className="font-cinzel font-normal mb-4 tracking-[.04em] text-[40px] text-[#1a4150]">
            OPENING HOURS
          </h2>
          <div className="text-[32px] text-[#1a4150] mb-6">~</div>
          <div className="text-[18px] text-[#2F2E2E] mb-16">
            <div>Mon - Thurs: 9am – 7pm</div>
            <div>Fri &amp; Sun: 9am – 4pm</div>
            <div>Saturday: Closed</div>
          </div>
          <h2 className="font-cinzel font-normal mb-4 tracking-[.04em] text-[40px] text-[#1a4150]">
            OUR LOCATION
          </h2>
          <div className="text-[32px] text-[#1a4150] mb-6">~</div>
          <div className="text-[18px] text-[#2F2E2E]">
            <div>22835 Califa St,</div>
            <div>Woodland Hills, CA 91367</div>
          </div>
        </div>
      </section>

      {/* Full-width image section */}
      <section className="w-full">
        <img
          src="/images/sec-6.avif"
          alt="Hand touching water"
          className="w-full object-cover"
          style={{ maxHeight: '540px' }}
          draggable="false"
        />
      </section>

      {/* Partnering Section */}
      <section className="w-full bg-[#d3d3d3] py-10 flex items-center justify-center">
        <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-5xl gap-8 px-4">
          {/* Text Block */}
          <div className="flex flex-col items-center md:items-end flex-1">
            <div className="text-[20px] text-[#33505a] mb-1 tracking-wide uppercase" style={{ fontFamily: 'Cinzel, serif' }}>
              Partnering with
            </div>
            <div className="text-[36px] text-[#33505a] mb-1 font-normal" style={{ fontFamily: 'Cinzel, serif' }}>
              Healing By Moses
            </div>
            <div className="text-[20px] text-[#33505a] tracking-wide" style={{ fontFamily: 'Cinzel, serif' }}>
              For Healing and Massage Therapy
            </div>
          </div>
          {/* Logo instead of Dotted Arrow */}
          <div className="hidden md:flex flex-col items-center mx-4">
              <Image src="/logo.svg" alt="Logo" width={25} height={50} className="w-[25px] h-[50px]" />
          </div>
          {/* Button */}
          <div className="flex-1 flex justify-center md:justify-start">
            <a
              href="https://www.healingbymoses.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#4d7686] text-white text-lg px-10 py-4 rounded-full font-normal shadow hover:bg-[#33505a] transition"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              Take Me There!
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
