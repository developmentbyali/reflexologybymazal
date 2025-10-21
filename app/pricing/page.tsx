export default function PricingPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center py-10 bg-white">
      <h1 className="font-cinzel text-4xl md:text-5x1 text-[#1a4150] mb-10 font-normal tracking-wide text-center">Choose Your Pricing Plan</h1>
      <div className="flex flex-col items-center w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 w-full max-w-4xl justify-center">
          {/* 60 Minute Session */}
          <div className="border border-gray-300 rounded-md bg-white shadow px-8 py-8 flex flex-col items-center" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
            <h2 className="text-xl md:text-2xl text-[#1a4150] mb-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>60 Minute Session</h2>
            <div className="flex items-start mb-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
              <span className="text-2xl text-[#1a4150] mr-1 mt-2">$</span>
              <span className="text-6xl text-[#1a4150] font-cinzel" style={{ fontFamily: 'Roboto, Arial, sans-serif', fontWeight: 50, fontStyle: 'normal' }}>120</span>
            </div>
            <p className="text-gray-700 mb-6 text-center" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Don't want to commit? Book a single session</p>
            <a href="tel:8186202214" className="bg-[#1a4150] text-white px-6 py-2 rounded shadow hover:bg-[#163544] transition mb-6 font-medium" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Call (818) 620-2214 to Book</a>
            <div className="border-t w-full pt-3 text-[#1a4150] text-center text-base" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>1 - 1 Hour Reflexology Session</div>
          </div>
          {/* 90 Minute Session */}
          <div className="border border-gray-300 rounded-md bg-white shadow px-8 py-8 flex flex-col items-center" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
            <h2 className="text-xl md:text-2xl text-[#1a4150] mb-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>90 Minute Session</h2>
            <div className="flex items-start mb-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
              <span className="text-2xl text-[#1a4150] mr-1 mt-2">$</span>
              <span className="text-6xl text-[#1a4150] font-cinzel" style={{ fontFamily: 'Roboto, Arial, sans-serif', fontWeight: 50, fontStyle: 'normal' }}>180</span>
            </div>
            <p className="text-gray-700 mb-6 text-center" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Maximize the benefits of Reflexology</p>
            <a href="tel:8186202214" className="bg-[#1a4150] text-white px-6 py-2 rounded shadow hover:bg-[#163544] transition mb-6 font-medium" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Call (818) 620-2214 to Book</a>
            <div className="border-t w-full pt-3 text-[#1a4150] text-center text-base" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>1 - 90 Minute Reflexology Session</div>
          </div>
        </div>
        {/* Savers Package Centered Below */}
        <div className="w-full flex justify-center">
          <div className="border border-gray-300 rounded-md bg-white shadow px-8 py-8 flex flex-col items-center max-w-md w-full mt-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
            <h2 className="text-xl md:text-2xl text-[#1a4150] mb-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Savers Package</h2>
            <div className="flex items-start mb-2" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
              <span className="text-2xl text-[#1a4150] mr-1 mt-2">$</span>
              <span className="text-6xl text-[#1a4150] font-cinzel" style={{ fontFamily: 'Roboto, Arial, sans-serif', fontWeight: 30, fontStyle: 'normal' }}>540</span>
            </div>
            <p className="text-gray-700 mb-6 text-center" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Perfect for lasting benefits</p>
            <a href="tel:8186202214" className="bg-[#1a4150] text-white px-6 py-2 rounded shadow hover:bg-[#163544] transition mb-6 font-medium" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>Call (818) 620-2214 to Book</a>
            <div className="border-t w-full pt-3 text-[#1a4150] text-center text-base" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>
              <span className="font-bold text-lg" style={{ fontFamily: 'Roboto Thin, Roboto, Arial, sans-serif', fontWeight: 100 }}>5</span> - 1-Hour Reflexology Sessions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
