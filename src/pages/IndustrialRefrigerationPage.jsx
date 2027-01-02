import { motion } from "framer-motion";
import { FaPhoneAlt, FaCheckCircle, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const equipmentRows = [
  {
    title: "Industrial Compressors",
    desc: "The heart of any refrigeration plant, our high-efficiency compressors are selected for their durability, load-handling capability, and low power consumption.",
    highlights: ["Ammonia Compressors & High-Speed Compressors", "Bitzer & ELGI Compressors", "Water-Cooled & Hermetic Systems"],
    image: "Industrial_Refrigeration 1.png"
  },
  {
    title: "Heat Rejection & Air Cooling Systems",
    desc: "We ensure optimal heat transfer across your facility with high-performance cooling units. From blast coolers to evaporative condensers, our solutions are engineered for rapid pull-down times and efficient temperature management.",
    highlights: ["Industrial Evaporators & Blast Coolers", "Evaporative Condensers & Condensing Units", "Industrial Cooling Towers & Plate Heat Exchangers"],
    image: "Industrial_Refrigeration 2.png"
  },
  {
    title: "Refrigerant Handling & Components",
    desc: "A plant's reliability depends on its valves, pumps, and receivers. We supply and install critical handling components designed to maintain system pressure, ensure liquid flow, and prevent refrigerant loss.",
    highlights: ["Ammonia Compressor Valves & Operating Valves", "Liquid Ammonia Pumps & Ammonia Receivers", "High-density EPS Thermocol Pipe Section Insulation"],
    image: "Industrial_Refrigeration 3.png"
  }
];

const imageUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/Industrial Refregerations/${encodeURIComponent(file)}`;

export default function IndustrialRefrigerationPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      {/* Hero */}
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={imageUrl("Industrial_Refrigeration 4.png")} alt="Industrial Refrigeration" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">High-Efficiency Refrigeration Plants & Machinery</h1>
            <p className="text-lg text-gray-300">Engineered for Continuous Industrial Performance.</p>
          </motion.div>
        </div>
      </section>

      {/* Alternating Layout */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {equipmentRows.map((row, idx) => {
            const flipped = idx % 2 === 1;
            return (
              <div key={idx} className="grid lg:grid-cols-2 gap-16 items-center">
                <div className={flipped ? "lg:col-start-2" : ""}>
                  <h2 className="text-3xl font-bold text-[#071A52] mb-6">{row.title}</h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">{row.desc}</p>
                  <ul className="space-y-4">
                    {row.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-semibold text-gray-700 bg-[#f8fafc] p-4 rounded-xl border border-slate-100">
                        <FaCheckCircle className="text-[#FF7A00] flex-shrink-0" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`rounded-3xl overflow-hidden shadow-2xl h-[350px] ${flipped ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <img src={imageUrl(row.image)} alt={row.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Material Section (Replaces Projects Grid) */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#071A52] mb-12 text-center">Quality Materials & Technical Integration</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-[#0B3B8C] mb-4">Insulated Panels</h3>
              <p className="text-sm text-gray-600">EPS/Thermocol sheets and insulated pipe sections for thermal integrity.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-[#0B3B8C] mb-4">Electrical Control</h3>
              <p className="text-sm text-gray-600">AMF, APFC, MCC, and pump control panels for safe plant operation.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-[#0B3B8C] mb-4">Quality Standards</h3>
              <p className="text-sm text-gray-600">ISO-certified manufacturing with multi-stage quality validation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#071A52] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Need Industrial Refrigeration Equipment?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => navigate("/contact")} className="bg-[#0B3B8C] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0d47ad] transition-all">Request a Quote</button>
            <a href="tel:+919838700617" className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-3"><FaPhoneAlt /> +91 98387 00617</a>
          </div>
        </div>
      </section>

      <FAQ pagePath="/industrial-refrigeration" />

    </div>
  );
}
