import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaTools,
  FaSnowflake,
  FaBolt,
  FaWind,
  FaExclamationTriangle,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaEnvelope,
  FaCogs,
  FaClipboardCheck,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const amcImages = [
  { file: "AMC 1.png", title: "Compressor Servicing", desc: "Routine inspection and maintenance of ammonia, Bitzer & ELGI compressors." },
  { file: "AMC 2.png", title: "Coil & Condenser Cleaning", desc: "Air cooling units, evaporative condensers and cooling towers kept at peak heat transfer." },
  { file: "AMC 3.png", title: "Electrical Panel Checks", desc: "Preventive inspection of AMF, APFC, MCC and pump control panels." },
  { file: "AMC 4.png", title: "Thermal Insulation Audit", desc: "Checking EPS/Thermocol panels and door seals to stop thermal leaks." },
  { file: "AMC 5.png", title: "On-Site Engineering Support", desc: "Trained service engineers responding quickly across India." },
  { file: "AMC 6.png", title: "System Testing & Calibration", desc: "Pressure, temperature and safety calibration for reliable operation." },
  { file: "AMC 7.png", title: "Breakdown Troubleshooting", desc: "Rapid fault diagnostics and repair to minimise downtime." },
];

const amcCovers = [
  {
    icon: <FaCogs />,
    title: "Refrigeration Machinery & Compressors",
    desc: "Routine servicing, performance checks, oil/filter inspections, and valve maintenance for ammonia, high-speed, Bitzer, ELGI, hermetic, and water-cooled compressors.",
  },
  {
    icon: <FaWind />,
    title: "Air Cooling Units & Heat Exchange Equipment",
    desc: "Cleaning, inspection, and servicing of air cooling units, evaporative condensers, cooling towers, condensing units, and liquid ammonia pumps to maintain optimal heat transfer.",
  },
  {
    icon: <FaBolt />,
    title: "Electrical & Control Panel Servicing",
    desc: "Preventive inspection, tightening of connections, testing, and calibration of AMF, APFC, MCC, power distribution, pump control, and meter panel boards.",
  },
  {
    icon: <FaSnowflake />,
    title: "Thermal Insulation & Enclosure Audits",
    desc: "Checking EPS/Thermocol wall, roof, and cold-storage door seals along with pipe-section insulation to detect thermal leaks, condensation, or moisture ingress early.",
  },
  {
    icon: <FaWind />,
    title: "Desiccant & Air-Handling Maintenance",
    desc: "Inspection and upkeep of industrial ventilation fans, desiccant/dehumidifier rotors, and heat recovery wheels.",
  },
  {
    icon: <FaExclamationTriangle />,
    title: "Fault Diagnostics & Breakdown Support",
    desc: "Rapid troubleshooting, repair, and component replacement (such as ammonia compressor valves and operating valves) to minimize downtime.",
  },
];

const amcBenefits = [
  {
    title: "Lower Energy Bills",
    desc: "Well-maintained compressors, clean coils, and airtight insulation reduce the load on your plant and cut electricity consumption.",
  },
  {
    title: "Extended Equipment Life",
    desc: "Preventive maintenance catches wear and tear early, protecting major capital investments from premature failure.",
  },
  {
    title: "Reduced Risk of Spoilage",
    desc: "Consistent temperature and humidity monitoring safeguards stored vegetables, fruits, seeds, pulses, dairy, frozen food, and pharmaceuticals.",
  },
  {
    title: "Predictable Maintenance Costs",
    desc: "Planned servicing schedules help avoid sudden, expensive emergency repairs and unbudgeted shutdowns.",
  },
  {
    title: "ISO-Certified Quality Standards",
    desc: "Backed by Gopala Thermopacks' Quality and Environment Management Systems and engineering team active since 2007.",
  },
];

const amcOptions = [
  {
    num: "01",
    title: "Preventive / Non-Comprehensive AMC",
    desc: "Scheduled periodic visits, inspections, cleaning, calibration, and technical support, with spare parts billed separately as needed.",
  },
  {
    num: "02",
    title: "Comprehensive AMC",
    desc: "Complete peace-of-mind coverage including scheduled preventive maintenance, breakdown visits, and agreed replacement components.",
  },
  {
    num: "03",
    title: "One-Time Servicing & Plant Health Audit",
    desc: "Ideal for older facilities looking to diagnose inefficiencies, repair faults, or prepare before peak harvest/storage seasons.",
  },
];

const facilities = [
  "Food & Vegetable Cold Storage Plants",
  "Controlled Atmosphere (CA) Cold Storage",
  "Meat & Frozen Food Cold Storage",
  "Fruit Ripening Chambers",
  "Commercial & Industrial Refrigeration Plants",
];

const offices = [
  { label: "Corporate Office", address: "85/1-2, Block-9, Govind Nagar, Kanpur – 208006, Uttar Pradesh, India" },
  { label: "Facility", address: "1884 Maharajpur, Kanpur Nagar, Kanpur" },
  { label: "Branch Office", address: "510, 5th Floor, Suratwala Mark Plazzo, Opp. Hotel Courtyard Marriott, Hinjewadi – Wakad Road, Pune – 411057" },
];

const imageUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/AMC Services/${encodeURIComponent(file)}`;

export default function AmcServicesPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      {/* Hero Section */}
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src={imageUrl("AMC 1.png")}
            alt="Cold Storage AMC Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A52] via-[#071A52]/90 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <span className="bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
              AMC Services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Cold Storage Plant AMC & <br /> Technical Maintenance Services
            </h1>
            <p className="text-xl text-[#FF7A00] font-semibold mb-6">
              Keep Your Cold Storage Running at Peak Efficiency—All Year Long.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              A single hour of unexpected downtime in a cold storage or industrial refrigeration plant can risk valuable inventory and drive up operating costs. At Gopala Thermopacks India Pvt. Ltd., our Annual Maintenance Contracts (AMC) are designed to deliver reliable, preventive care that maximizes equipment life, maintains steady temperatures, and keeps energy consumption under control—so your facility stays profitable and stress-free.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-4">AMC in Action</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our service engineers keep refrigeration plants running safely and efficiently across India.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amcImages.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 group"
              >
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img
                    src={imageUrl(img.file)}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#071A52] mb-1">{img.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{img.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Our AMC Services Cover */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-4">What Our AMC Services Cover</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our experienced technical team performs structured inspections, servicing, and troubleshooting across every critical part of your plant:
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {amcCovers.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center text-[#0B3B8C] text-xl mb-6 group-hover:bg-[#0B3B8C] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-[#071A52] mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#071A52] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Benefits of Partnering with Gopala Thermopacks for AMC</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {amcBenefits.map((b, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-sm">
                <FaCheckCircle className="text-[#FF7A00] text-2xl mb-4" />
                <h3 className="text-xl font-bold mb-2">{b.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flexible AMC Options */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-4">Flexible AMC Options</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We offer customized maintenance plans tailored to the size, age, and operating intensity of your facility:</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {amcOptions.map((option, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="border border-slate-200 rounded-2xl p-8 bg-[#f8fafc] hover:border-[#0B3B8C] transition-all"
              >
                <div className="text-[#FF7A00] font-extrabold text-3xl mb-4">{option.num}</div>
                <h3 className="text-xl font-bold text-[#071A52] mb-3">{option.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{option.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities We Service */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-10 text-center">Facilities We Service</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {facilities.map((f, i) => (
              <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm border border-slate-100">
                <FaClipboardCheck className="text-[#FF7A00] text-lg flex-shrink-0" />
                <span className="font-semibold text-[#071A52]">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Block */}
      <section className="py-24 bg-[#071A52] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Protect Your Plant Before Peak Season Hits.</h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Share your plant capacity, compressor type, and location—our service engineers will prepare a tailored AMC proposal for your facility.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#0B3B8C] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0d47ad] transition-all"
            >
              Request an AMC Quote
            </button>
            <a
              href="tel:+919838700617"
              className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-3"
            >
              <FaPhoneAlt /> Call +91 98387 00617
            </a>
          </div>

          {/* Contact Details */}
          <div className="mt-16 grid md:grid-cols-3 gap-6 text-left">
            {offices.map((o, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <FaMapMarkerAlt className="text-[#FF7A00] mb-3" />
                <h4 className="font-bold mb-1">{o.label}</h4>
                <p className="text-gray-300 text-sm">{o.address}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#FF7A00]" /> +91 9838700617 | +91 7232922333 | +91 8052875755 | +91 9628665656
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-[#FF7A00]" /> info@gopalathermopacks.com
            </span>
          </div>
        </div>
      </section>

      <FAQ pagePath="/amc-services" />

    </div>
  );
}
