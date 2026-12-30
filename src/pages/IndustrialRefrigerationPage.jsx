import { motion } from "framer-motion";
import { FaPhoneAlt, FaCheckCircle, FaMapMarkerAlt, FaEnvelope, FaSnowflake, FaTools, FaBolt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const imageUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/Industrial Refregerations/${encodeURIComponent(file)}`;

const coreEquipment = [
  {
    title: "Industrial Compressors",
    items: [
      "Ammonia Compressors & High-Speed Compressors",
      "Bitzer Compressors & ELGI Compressors",
      "Water-Cooled Compressors & Hermetic Compressors",
      "CO2 Machines & Industrial Refrigeration Compressor Packages"
    ],
    image: "Industrial_Refrigeration 1.png"
  },
  {
    title: "Heat Rejection & Air Cooling Systems",
    items: [
      "Air Cooling Units (Industrial evaporators/blast coolers)",
      "Evaporative Condensers & Condensing Units",
      "Cooling Towers",
      "Plate Heat Exchangers"
    ],
    image: "Industrial_Refrigeration 2.png"
  },
  {
    title: "Refrigerant Handling & Control Components",
    items: [
      "Ammonia Compressor Valves & Operating Valves",
      "Liquid Ammonia Pumps",
      "Ammonia Receivers",
      "Insulated Refrigeration Piping (using high-density EPS Thermocol Pipe Sections)"
    ],
    image: "Industrial_Refrigeration 3.png"
  }
];

const applications = [
  "Food & Vegetable Cold Storage Plants",
  "Controlled Atmosphere (CA) Cold Storage",
  "Meat & Frozen Food Storage Facilities",
  "Fruit Ripening Chambers",
  "Commercial & Industrial Refrigeration Plants"
];

const electricalPanels = [
  "AMF & APFC Panels",
  "MCC Panels & Electric Control Panels",
  "Distribution Panels, Pump Control Panels & Meter Panel Boards"
];

const lifecycleSteps = [
  { title: "System Design & Selection", desc: "Sizing compressors, condensers, evaporators, and receivers based on your required capacity and target temperature." },
  { title: "Installation & Piping", desc: "On-site assembly, insulated refrigerant piping, valve fitting, and electrical panel integration." },
  { title: "Testing & Commissioning", desc: "Pressure testing, safety calibration, and temperature-pull-down trials prior to handover." },
  { title: "Maintenance & AMC", desc: "Preventive servicing, compressor overhauls, valve replacement, and rapid troubleshooting through dedicated AMC Services." }
];

const whyChooseUs = [
  "ISO-Certified Standards: Certified for both Quality and Environment Management Systems, with multi-stage engineering quality checks.",
  "Proven Since 2007: Trusted across India and international markets by major organizations including Indian Railways, Indian Air Force, NTPC, Indian Oil, Britannia, Parle, and Aditya Birla Group.",
  "Dedicated R&D & Support: Backed by experienced technical professionals, a spacious manufacturing setup, and responsive after-sales service."
];

const offices = [
  { label: "Corporate Office", address: "85/1-2, Block-9, Govind Nagar, Kanpur – 208006, Uttar Pradesh, India" },
  { label: "Facility", address: "1884 Maharajpur, Kanpur Nagar, Kanpur" },
  { label: "Branch Office", address: "510, 5th Floor, Suratwala Mark Plazzo, Opp. Hotel Courtyard Marriott, Hinjewadi – Wakad Road, Pune – 411057" },
];

export default function IndustrialRefrigerationPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src={imageUrl("Industrial_Refrigeration 4.png")}
            alt="Industrial Refrigeration Systems"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A52] via-[#071A52]/90 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <span className="bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
              Industrial Refrigeration
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              High-Efficiency Refrigeration Plants & Machinery Engineered for Continuous Industrial Performance.
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Reliable cooling is the backbone of modern food processing, cold storage, and industrial operations. At Gopala Thermopacks India Pvt. Ltd., we manufacture, supply, export, and service complete Industrial Refrigeration Plants and Equipment—built with robust components, low power consumption, easy maintenance, and long service life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Alternating Split Layout for Core Equipment */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#071A52] mb-4">Core Refrigeration Equipment & Machinery</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We supply and integrate a complete range of industrial-grade refrigeration machinery tailored to your cooling load and facility design.</p>
            <div className="w-20 h-1 bg-[#FF7A00] mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-20">
            {coreEquipment.map((section, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <div key={idx} className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? "lg:grid-flow-dense" : ""}`}>
                  <div className={isEven ? "lg:col-start-2" : ""}>
                    <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-xs">Category 0{idx + 1}</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#071A52] mt-1 mb-6">{section.title}</h3>
                    <ul className="space-y-3">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 bg-[#f8fafc] p-4 rounded-xl border border-slate-100">
                          <FaCheckCircle className="text-[#FF7A00] mt-1 flex-shrink-0" />
                          <span className="text-gray-700 font-medium text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`rounded-2xl overflow-hidden shadow-xl h-[360px] ${isEven ? "lg:col-start-1" : ""}`}>
                    <img
                      src={imageUrl(section.image)}
                      alt={section.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Applications & Electrical Panels (Split Layout) */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Applications */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold text-[#071A52] mb-6 flex items-center gap-3">
                <FaSnowflake className="text-[#FF7A00]" /> Applications & Plant Types
              </h3>
              <p className="text-gray-600 text-sm mb-6">Our refrigeration engineering supports a wide spectrum of temperature-critical facilities:</p>
              <ul className="space-y-3">
                {applications.map((app, i) => (
                  <li key={i} className="flex items-center gap-3 bg-[#f8fafc] p-3.5 rounded-xl border border-slate-100 text-sm font-semibold text-gray-700">
                    <span className="w-2 h-2 rounded-full bg-[#FF7A00]" /> {app}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Electrical Panels */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100">
              <h3 className="text-2xl font-bold text-[#071A52] mb-6 flex items-center gap-3">
                <FaBolt className="text-[#FF7A00]" /> Electrical & Control Integration
              </h3>
              <p className="text-gray-600 text-sm mb-6">Every refrigeration plant is backed by reliable power and control infrastructure built in-house:</p>
              <ul className="space-y-3">
                {electricalPanels.map((panel, i) => (
                  <li key={i} className="flex items-center gap-3 bg-[#f8fafc] p-3.5 rounded-xl border border-slate-100 text-sm font-semibold text-gray-700">
                    <span className="w-2 h-2 rounded-full bg-[#0B3B8C]" /> {panel}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* End-to-End Engineering & Lifecycle */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-4">End-to-End Engineering & Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Beyond equipment supply, our team supports the full lifecycle of your refrigeration system:</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {lifecycleSteps.map((step, i) => (
              <div key={i} className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100 relative">
                <div className="text-[#FF7A00] font-extrabold text-3xl mb-4">0{i + 1}</div>
                <h3 className="text-xl font-bold text-[#071A52] mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Gopala Thermopacks */}
      <section className="py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-xs">Our Reputation</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Why Choose Gopala Thermopacks?</h2>
              <div className="space-y-6">
                {whyChooseUs.map((reason, i) => {
                  const [title, desc] = reason.split(": ");
                  return (
                    <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                      <h3 className="text-lg font-bold text-[#FF7A00] mb-2">{title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl h-[450px]">
              <img
                src={imageUrl("Industrial_Refrigeration 5.png")}
                alt="Industrial Refrigeration Plant"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Block & Footer Snippet */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-6">
            Need Industrial Refrigeration Equipment or a Complete Plant Setup?
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Share your cooling capacity, refrigerant preference, or project requirements—our engineering team will provide the right equipment recommendation and quotation.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#071A52] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0b296e] shadow-lg transition-all"
            >
              Request a Quote
            </button>
            <a
              href="tel:+919838700617"
              className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 shadow-lg transition-all flex items-center gap-3"
            >
              <FaPhoneAlt /> Call +91 98387 00617
            </a>
          </div>

          {/* Contact Details Snippet */}
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {offices.map((o, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <FaMapMarkerAlt className="text-[#FF7A00] mb-3" />
                <h4 className="font-bold text-[#071A52] mb-1">{o.label}</h4>
                <p className="text-gray-600 text-xs leading-relaxed">{o.address}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-6 text-sm text-gray-600 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#FF7A00]" /> +91 9838700617 | +91 7232922333 | +91 8052875755 | +91 9628665656
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-[#FF7A00]" /> gopalatharmopack@gmail.com
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
