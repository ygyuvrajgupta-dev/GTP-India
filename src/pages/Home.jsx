import Hero from "../components/Hero";
import Services from "../components/Services";
import Clients from "../components/Clients";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      <Hero />

      {/* Short Credibility Section */}
      <section className="py-12 bg-[#f8fafc] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-center gap-8">
            <div className="max-w-md">
              <h2 className="text-2xl font-bold text-[#071A52] mb-2">Our Credibility</h2>
              <p className="text-gray-500">Trusted by India's leading industrial brands since 2007.</p>
            </div>
            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-bold text-[#0B3B8C]">35+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#0B3B8C]">500+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Projects Done</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services limit={3} />

      <Clients />

      {/* Final Home CTA */}
      <section className="py-20 bg-[#071A52] text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your industrial project?</h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
            Contact our engineering team today for a comprehensive consultation and custom solution design.
          </p>
          <button
            onClick={() => navigate("/contact")}
            className="bg-[#0B3B8C] text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-[#0d47ad] transition-all"
          >
            Talk to an Engineer →
          </button>
        </div>
      </section>
    </div>
  );
}
