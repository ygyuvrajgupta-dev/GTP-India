import { motion } from "framer-motion";
import { FaPhoneAlt, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const coldStorageRows = [
  {
    title: "Thermal Insulation & Enclosure Setup",
    desc: "Airtight building envelopes are critical for maintaining low operating costs. We supply and install high-density EPS / Thermocol sheets, pipe sections, insulated walls, roofs, partitions, and specialized cold-storage doors designed to eliminate heat ingress and thermal bridging.",
    highlights: ["High-density EPS/Thermocol panels and insulated doors", "Optimized thermal envelope to reduce refrigeration load", "Moisture-resistant and durable barrier installation"],
    image: "industrial.png"
  },
  {
    title: "Refrigeration Machinery & System Integration",
    desc: "At the core of every reliable plant is heavy-duty refrigeration machinery. We supply, install, and integrate industrial compressors (Ammonia, High-Speed, Bitzer, ELGI, Hermetic, and Water-Cooled), air cooling units, evaporative condensers, cooling towers, and liquid ammonia pumps.",
    highlights: ["Ammonia and Freon-based high-efficiency compressors", "Evaporative condensers and cooling towers for maximum heat rejection", "Customized liquid ammonia pumps and insulated piping networks"],
    image: "fruits.png"
  },
  {
    title: "Electrical Control & Power Distribution",
    desc: "Safe and automated electrical control infrastructure guarantees continuous, uninterrupted plant operation. Our engineers build in-house AMF, APFC, MCC, power distribution, and pump control panels tailored to protect heavy motors against voltage fluctuations.",
    highlights: ["In-house manufactured AMF, APFC, and MCC panels", "Advanced pump control and automated temperature triggers", "Overload protection and balanced load distribution"],
    image: "vegetables.png"
  },
  {
    title: "Testing, Commissioning & Lifecycle AMC",
    desc: "Installation is followed by rigorous pressure and temperature trials to verify pull-down performance before handover. We back our installations with ongoing preventive maintenance through dedicated Cold Storage Plant AMC Services.",
    highlights: ["Rigorous pressure and temperature pull-down testing", "Comprehensive operator safety and handling guidance", "Ongoing preventive maintenance and AMC coverage"],
    image: "seeds.png"
  }
];

const imageUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/cold_storage/${encodeURIComponent(file)}`;

export default function ColdStorageInstallationPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      {/* Hero Section */}
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={imageUrl("industrial.png")} alt="Cold Storage Installation" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <span className="bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
              Installation & Engineering
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Engineered Cold Storage Solutions Built for Efficiency, Freshness & Longevity.
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Preserving agricultural produce and perishables requires precision-engineered temperature control, airtight thermal insulation, and dependable refrigeration machinery. At Gopala Thermopacks India Pvt. Ltd., we provide end-to-end Cold Storage Installation Services—from initial layout design and insulation to refrigeration plant setup, electrical control integration, and Annual Maintenance Contracts (AMC).
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Showcase / Media-Text Rows */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {coldStorageRows.map((row, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div key={idx} className="grid lg:grid-cols-2 gap-12 items-center">
                <div className={isEven ? "lg:col-start-2 lg:row-start-1" : ""}>
                  <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-xs">Phase 0{idx + 1}</span>
                  <h2 className="text-2xl md:text-4xl font-bold text-[#071A52] mt-1 mb-6">{row.title}</h2>
                  <p className="text-gray-600 leading-relaxed mb-6">{row.desc}</p>
                  <ul className="space-y-3">
                    {row.highlights.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 bg-[#f8fafc] p-3.5 rounded-xl border border-slate-100 text-sm font-semibold text-gray-700">
                        <FaCheckCircle className="text-[#FF7A00] flex-shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`rounded-3xl overflow-hidden shadow-2xl h-[380px] bg-slate-100 ${isEven ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <img src={imageUrl(row.image)} alt={row.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Commodity Table */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-[#071A52] mb-3">Crops, Produce & Commodities We Serve</h2>
            <p className="text-gray-600">Different agricultural and commercial commodities require distinct temperature and humidity ranges.</p>
          </div>
          <table className="w-full text-left border-collapse border border-gray-200 bg-white shadow-sm rounded-xl overflow-hidden">
            <thead className="bg-[#071A52] text-white">
              <tr>
                <th className="p-4 border border-[#071A52]">Category</th>
                <th className="p-4 border border-[#071A52]">Key Commodities</th>
                <th className="p-4 border border-[#071A52]">Typical Storage Conditions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="hover:bg-slate-50"><td className="p-4 border font-bold">Vegetables</td><td className="p-4 border">Potatoes, Onions, Garlic, Green Peas, Tomatoes, Leafy Greens</td><td className="p-4 border">+1°C to +10°C</td></tr>
              <tr className="hover:bg-slate-50"><td className="p-4 border font-bold">Fruits</td><td className="p-4 border">Apples, Grapes, Mangoes, Bananas, Oranges, Pomegranates</td><td className="p-4 border">+0°C to +13°C</td></tr>
              <tr className="hover:bg-slate-50"><td className="p-4 border font-bold">Seeds</td><td className="p-4 border">Hybrid Vegetable Seeds, Paddy, Wheat, Cotton Seeds</td><td className="p-4 border">+5°C to +15°C</td></tr>
              <tr className="hover:bg-slate-50"><td className="p-4 border font-bold">Pulses & Grains</td><td className="p-4 border">Chana, Moong, Urad, Rice, Wheat, Spices</td><td className="p-4 border">+10°C to +20°C</td></tr>
              <tr className="hover:bg-slate-50"><td className="p-4 border font-bold">Dairy & Frozen</td><td className="p-4 border">Milk, Butter, Cheese, Paneer, Meat, Seafood</td><td className="p-4 border">-18°C to +4°C</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#071A52] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Planning a Cold Storage Installation?</h2>
          <p className="text-gray-300 mb-10 text-lg">
            Share your site details, required capacity, and target temperature range—our engineering team will recommend the right solution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#0B3B8C] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0d47ad] transition-all"
            >
              Request a Consultation
            </button>
            <a
              href="tel:+919838700617"
              className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-3"
            >
              <FaPhoneAlt /> Call +91 98387 00617
            </a>
          </div>
        </div>
      </section>

      <FAQ pagePath="/cold-storage-installation" />

    </div>
  );
}
