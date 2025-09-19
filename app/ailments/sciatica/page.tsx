import PostLayout from "../../components/PostLayout";

export default function SciaticaPage() {
  return (
    <PostLayout title="Sciatica & Reflexology">
      <p className="mb-4 text-gray-700">
        Our Reflexology for Sciatica Relief is designed to bring natural relief to those who suffer from sciatic pain. By applying localized pressure to key reflex points on the feet, hands, and ears, we work to stimulate blood flow and promote relaxation in the affected area. Many of our clients report feeling a significant reduction in pain and inflammation after just a few sessions.
      </p>
      <hr className="my-6 border-gray-600" />

      {/* Benefits Section */}
  <section className="max-w-5xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-36 gap-y-18">
        {/* 1 */}
        <div className="flex gap-5 items-start">
          <span className="mt-1"><svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#dbe7ef" /><circle cx="20" cy="20" r="8" fill="#7a98a1" /><circle cx="20" cy="20" r="4" fill="#0e3c53" /></svg></span>
          <div>
            <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">Muscle Relaxation</h3>
            <p className="text-gray-700">Reflexology helps relax the muscles surrounding the knee, which can significantly reduce tension and discomfort.</p>
          </div>
        </div>
        {/* 2 */}
        <div className="flex gap-5 items-start">
          <span className="mt-1"><svg width="40" height="40" viewBox="0 0 40 40"><rect x="10" y="10" width="20" height="20" fill="#dbe7ef" /><rect x="15" y="15" width="10" height="10" fill="#7a98a1" /><rect x="18" y="18" width="4" height="4" fill="#0e3c53" /></svg></span>
          <div>
            <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">Enhanced Mobility</h3>
            <p className="text-gray-700">By reducing muscle tension and promoting relaxation, reflexology can contribute to improved knee mobility, making it easier to move and engage in daily activities.</p>
          </div>
        </div>
        {/* 3 */}
        <div className="flex gap-5 items-start">
          <span className="mt-1"><svg width="40" height="40" viewBox="0 0 40 40"><polygon points="20,8 32,32 8,32" fill="#dbe7ef" /><polygon points="20,14 28,30 12,30" fill="#7a98a1" /><polygon points="20,20 24,28 16,28" fill="#0e3c53" /></svg></span>
          <div>
            <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">Pain Alleviation</h3>
            <p className="text-gray-700">Reflexology can effectively reduce knee pain by promoting relaxation and reducing muscle tension, potentially providing immediate relief.</p>
          </div>
        </div>
        {/* 4 */}
        <div className="flex gap-5 items-start">
          <span className="mt-1"><svg width="40" height="40" viewBox="0 0 40 40"><polygon points="8,20 32,20 20,32" fill="#dbe7ef" /><polygon points="12,20 28,20 20,28" fill="#7a98a1" /><polygon points="16,20 24,20 20,24" fill="#0e3c53" /></svg></span>
          <div>
            <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">Enhanced Blood Circulation</h3>
            <p className="text-gray-700">Reflexology improves blood circulation, potentially reducing inflammation around the knee and aiding in the delivery of essential nutrients to the affected area.</p>
          </div>
        </div>
        {/* 5 */}
        <div className="flex gap-5 items-start">
          <span className="mt-1"><svg width="40" height="40" viewBox="0 0 40 40"><ellipse cx="20" cy="28" rx="12" ry="8" fill="#dbe7ef" /><ellipse cx="20" cy="28" rx="8" ry="4" fill="#7a98a1" /><ellipse cx="20" cy="28" rx="4" ry="2" fill="#0e3c53" /></svg></span>
          <div>
            <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">Improved Nerve Function</h3>
            <p className="text-gray-700">Reflexology may indirectly enhance the function of the nervous system by promoting relaxation and potentially reducing pressure on the knee nerves.</p>
          </div>
        </div>
        {/* 6 */}
        <div className="flex gap-5 items-start">
          <span className="mt-1"><svg width="40" height="40" viewBox="0 0 40 40"><polygon points="8,32 32,32 20,8" fill="#dbe7ef" /><polygon points="12,30 28,30 20,14" fill="#7a98a1" /><polygon points="16,28 24,28 20,20" fill="#0e3c53" /></svg></span>
          <div>
            <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">Holistic Well-being</h3>
            <p className="text-gray-700">Reflexology takes a holistic approach to overall health, which may address imbalances and contribute to a reduction in the frequency and severity of knee pain.</p>
          </div>
        </div>
      </section>
    </PostLayout>
  );
}
