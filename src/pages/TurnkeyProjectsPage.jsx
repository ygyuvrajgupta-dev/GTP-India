import { motion } from "framer-motion";
import { FaCheckCircle, FaDraftingCompass, FaIndustry, FaTools, FaBolt, FaCogs, FaWarehouse, FaPhoneAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const turnkeyCovers = [
  {
    num: "1",
    title: "Assessment & Engineering Design",
    desc: "Requirement analysis, site evaluation, heat-load calculations, and layout planning tailored to your storage capacity, temperature range, and product type."
  },
  {
    num: "2",
    title: "Civil & Structural Coordination",
    desc: "Seamless alignment with civil foundations, industrial sheds, and structural fabrication to ensure your building envelope is built for long-term thermal efficiency."
  },
  {
    num: "3",
    title: "Thermal Insulation & Enclosure Setup",
    desc: "Supply and installation of high-density EPS/Thermocol sheets, pipe sections, insulated walls, roofs, partitions, and cold-storage doors to prevent energy loss and thermal stress."
  },
  {
    num: "4",
    title: "Refrigeration Plant & Piping",
    desc: "Supply, assembly, and integration of industrial refrigeration machinery—including ammonia/high-speed/hermetic compressors, air cooling units, evaporative condensers, cooling towers, liquid ammonia pumps, and insulated piping."
  },
  {
    num: "5",
    title: "Electrical Control & Integration",
    desc: "In-house manufacturing and wiring of custom AMF, APFC, MCC, power distribution, and pump control panels engineered specifically for reliable refrigeration plant operation."
  },
  {
    num: "6",
    title: "Testing, Commissioning & Handover",
    desc: "Rigorous quality checks, pressure and temperature trials, safety calibration, and operator guidance to ensure your facility runs smoothly from day one."
  },
  {
    num: "7",
    title: "AMC & Technical Support",
    desc: "Ongoing preventive maintenance, compressor servicing, electrical panel support, and rapid troubleshooting through dedicated Annual Maintenance Contracts (AMC)."
  }
];

const facilityTypes = [
  "Food & Vegetable Cold Storage Plants",
  "Controlled Atmosphere (CA) Cold Storage",
  "Meat & Frozen Food Storage Facilities",
  "Fruit Ripening Chambers",
  "Commercial & Industrial Refrigeration Plants"
];

const clientTrust = [
  "Indian Railways",
  "Indian Air Force",
  "NTPC",
  "Indian Oil",
  "Britannia",
  "Parle",
  "Aditya Birla Group"
];

export default function TurnkeyProjectsPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center bg-[#071A52] text-white overflow-hidden py-24">
        <div className="absolute inset-0 opacity-25">
          <img
            src={`${import.meta.env.BASE_URL}web_info_images/Explore_Turnkey_Projects/Turnkey_1.png`}
            alt="Turnkey Industrial Cold Storage"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A52] via-[#071A52]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
              Turnkey Execution
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              From Concept to Commissioning — One Partner, Zero Coordination Gaps.
            </h1>
            <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-10">
              Building an industrial cold-storage facility or refrigeration plant shouldn’t require managing half a dozen separate contractors. At Gopala Thermopacks India Pvt. Ltd., we deliver end-to-end turnkey cold-chain and industrial infrastructure projects—handling everything from engineering design and thermal insulation to machinery supply, electrical control panels, installation, and long-term maintenance.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/contact")}
                className="bg-[#FF7A00] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 shadow-lg transition-all"
              >
                Request a Project Consultation
              </button>
              <a
                href="tel:+919838700617"
                className="border-2 border-white/40 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <FaPhoneAlt /> Call +91 98387 00617
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Image showcase */}
      <section className="py-16 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-lg h-64">
              <img
                src={`${import.meta.env.BASE_URL}web_info_images/Explore_Turnkey_Projects/Turnkey_2.png`}
                alt="Turnkey Project Facility"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-64">
              <img
                src={`${import.meta.env.BASE_URL}web_info_images/Explore_Turnkey_Projects/Turnkey_3.png`}
                alt="Refrigeration Machinery"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-64">
              <img
                src={`${import.meta.env.BASE_URL}web_info_images/Explore_Turnkey_Projects/Turnkey_4.png`}
                alt="Insulation & Panels"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Our Turnkey Execution Covers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm">Comprehensive Execution</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#071A52] mt-2 mb-4">What Our Turnkey Execution Covers</h2>
            <div className="w-20 h-1 bg-[#FF7A00] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {turnkeyCovers.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group"
              >
                <div className="w-12 h-12 bg-[#071A52] text-white rounded-xl flex items-center justify-center font-bold text-lg mb-6 group-hover:bg-[#FF7A00] transition-colors">
                  {item.num}
                </div>
                <h3 className="text-xl font-bold text-[#071A52] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Turnkey Facility Types & Why Choose Us */}
      <section className="py-24 bg-[#071A52] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src={`${import.meta.env.BASE_URL}web_info_images/Explore_Turnkey_Projects/Turnkey_5.png`}
            alt="Industrial background"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Facility Types */}
            <div>
              <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm">Applications</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Turnkey Facility Types</h2>
              <p className="text-gray-300 mb-8">
                We engineer and construct custom facilities tailored to exact thermal and operational standards across diverse industries:
              </p>
              <ul className="space-y-4">
                {facilityTypes.map((facility, idx) => (
                  <li key={idx} className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                    <FaCheckCircle className="text-[#FF7A00] flex-shrink-0 text-lg" />
                    <span className="font-semibold">{facility}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Choose Gopala */}
            <div>
              <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm">Our Edge</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Why Choose Gopala for Turnkey Execution?</h2>

              <div className="space-y-6">
                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-[#FF7A00] mb-2">Single-Point Accountability</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    One engineering team manages design, supply, installation, and commissioning—reducing delays and cost overruns.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-[#FF7A00] mb-2">In-House Quality Control</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Backed by ISO-certified Quality & Environment Management Systems, dedicated R&D, and multi-stage engineering checks.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-[#FF7A00] mb-2">Proven Since 2007</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    Trusted across India by leading industrial and public-sector names:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {clientTrust.map((client, cIdx) => (
                      <span key={cIdx} className="bg-white/10 text-xs px-3 py-1 rounded-full font-medium">
                        {client}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Additional Image Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px]">
            <img
              src={`${import.meta.env.BASE_URL}web_info_images/Explore_Turnkey_Projects/Turnkey_6.png`}
              alt="Completed Turnkey Project"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Call to Action (CTA) Block */}
      <section className="py-24 bg-[#f8fafc] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-6">
            Planning a new cold storage or industrial cooling facility?
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
            Share your site details, required capacity, and target temperature range—our engineering team will prepare a tailored turnkey project proposal.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#071A52] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0b296e] shadow-lg transition-all"
            >
              Request a Project Consultation
            </button>
            <a
              href="tel:+919838700617"
              className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 shadow-lg transition-all flex items-center gap-3"
            >
              <FaPhoneAlt /> Call +91 98387 00617
            </a>
          </div>
        </div>
      </section>

      <FAQ pagePath="/turnkey-projects" />

    </div>
  );
}
