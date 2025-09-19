
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start">
      {/* Contact Info Section */}
      <section className="w-full text-center py-16">
        <h1 className="font-cinzel text-[2.75rem] md:text-[3.75rem] text-[#1a4150] mb-6 font-normal tracking-wide">CONTACT</h1>
        <div className="text-[2rem] md:text-[2.5rem] text-[#1a4150] mb-6">~</div>
        <div className="text-[1.25rem] md:text-[1.75rem] text-[#1a4150] mb-2">
          Call or Text: <a href="tel:8186202214" className="underline">818-620-2214</a>
        </div>
        <div className="text-[1rem] md:text-[1.25rem] text-[#1a4150] mb-2">
          Email: <a href="mailto:reflexologybymazal@hotmail.com" className="underline">reflexologybymazal@hotmail.com</a>
        </div>
        <div className="text-[1rem] md:text-[1.25rem] text-[#1a4150]">
          22835 Califa Street, Woodland Hills, CA 91367
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full flex justify-center items-center py-12 bg-[#7a98a1]">
        <div className="rounded-lg overflow-hidden shadow-lg" style={{ width: "900px", maxWidth: "100%" }}>
          <iframe
            title="Reflexology by Mazal Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.393964624956!2d-118.6260736847827!3d34.17607318057009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c29c1e2e2e2e2e%3A0x2e2e2e2e2e2e2e2e!2s22835%20Califa%20St%2C%20Woodland%20Hills%2C%20CA%2091367!5e0!3m2!1sen!2sus!4v1695052800000!5m2!1sen!2sus"
            width="900"
            height="400"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
