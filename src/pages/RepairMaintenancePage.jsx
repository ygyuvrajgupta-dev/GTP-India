import { motion } from "framer-motion";
import { FaPhoneAlt, FaCheckCircle, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const repairSections = [
  {
    eyebrow: "Mechanical & Refrigeration Care",
    title: "Industrial Compressor Overhaul & Valve Servicing",
    desc: "Your compressor is the heart of your cooling plant. Over time, continuous operating loads can cause valve wear, pressure drops, oil degradation, and abnormal vibration. Our technicians inspect, diagnose, and overhaul a full range of industrial compressors—replacing worn gaskets, seals, and operating valves to bring your machinery back to rated efficiency and prevent costly motor failures.",
    features: ["Servicing for ammonia, high-speed, Bitzer, ELGI, hermetic, and water-cooled compressors", "Replacement of ammonia compressor valves and operating valves", "Oil checks, alignment, pressure testing, and leak diagnostics"],
    image: "Repair 1.png"
  },
  {
    eyebrow: "Heat Transfer Efficiency",
    title: "Air Cooling Units, Condensers & Cooling Tower Repair",
    desc: "Blocked coils, scaled condensers, or malfunctioning fans force your entire plant to work harder while consuming significantly more electricity. We perform thorough cleaning, fan motor servicing, coil repairs, and pump maintenance across your heat-rejection and evaporator systems so your chambers pull down to target temperatures quickly and consistently.",
    features: ["Evaporator air cooling unit repair, fin cleaning, and fan motor replacement", "Evaporative condenser descaling, nozzle checks, and cooling tower maintenance", "Liquid ammonia pump servicing and ammonia receiver inspection"],
    image: "Repair 2.png"
  },
  {
    eyebrow: "Power & Automation Reliability",
    title: "Electrical Control Panel Troubleshooting & Component Replacement",
    desc: "Electrical faults are among the leading causes of sudden plant shutdowns. Our engineering team traces wiring faults, tests relays and contactors, recalibrates safety cutouts, and replaces damaged switchgear inside your control panels—ensuring safe, balanced power distribution and protecting expensive motors and compressors from voltage fluctuations or overload.",
    features: ["Diagnostics and repair for AMF, APFC, MCC, and electric control panels", "Servicing of distribution panels, pump control panels, and meter panel boards", "Terminal tightening, thermal checks, breaker replacement, and load balancing"],
    image: "Repair 3.png"
  },
  {
    eyebrow: "Energy Loss Prevention",
    title: "Thermal Insulation, Piping & Cold Room Door Repairs",
    desc: "Damaged door gaskets, cracked wall panels, or deteriorating pipe insulation let warm ambient air seep into your facility—causing ice buildup, sweating pipes, moisture damage, and rising power bills. We audit your building envelope and carry out targeted repairs to restore an airtight, energy-efficient thermal seal.",
    features: ["Replacement of worn cold-storage door seals, hinges, and hardware", "Patching and repairing EPS/Thermocol wall, ceiling, and roof insulation", "Re-insulating chilled water and refrigeration pipelines using high-density pipe sections"],
    image: "Repair 4.png"
  },
  {
    eyebrow: "Air Handling Systems",
    title: "Desiccant Rotor, Dehumidifier & Ventilation Servicing",
    desc: "For facilities that depend on strict humidity and airflow control—such as food processing, pharmaceuticals, horticulture, and industrial complexes—we maintain and repair specialized air-handling equipment to keep indoor air quality and moisture levels steady.",
    features: ["Inspection and servicing of desiccant rotors and dehumidifier units", "Repair of heat recovery wheels and industrial ventilation fans", "Filter cleaning, drive belt replacement, and airflow balancing"],
    image: "Repair 5.png"
  }
];

const processSteps = [
  "Fault Reporting & Initial Assessment: Share your issue, plant type, and symptoms with our support desk for quick technical guidance.",
  "On-Site Inspection & Diagnostics: Our engineers visit your facility to pinpoint the root cause across mechanical, electrical, or insulation systems.",
  "Repair & Quality Replacement: We execute repairs using reliable, engineering-checked components sourced from reputed vendors.",
  "Testing & Handover: Every repaired system is pressure-tested, monitored for stable temperature pull-down, and handed back with clear maintenance recommendations."
];

const offices = [
  { label: "Corporate Office", address: "85/1-2, Block-9, Govind Nagar, Kanpur – 208006, Uttar Pradesh, India" },
  { label: "Facility", address: "1884 Maharajpur, Kanpur Nagar, Kanpur" },
  { label: "Branch Office", address: "510, 5th Floor, Suratwala Mark Plazzo, Opp. Hotel Courtyard Marriott, Hinjewadi – Wakad Road, Pune – 411057" },
];

const imageUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/Repair Maintainance/${encodeURIComponent(file)}`;

export default function RepairMaintenancePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      {/* Hero Section */}
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={imageUrl("Repair 6.png")} alt="Repair and Maintenance" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 block">Technical Support & Field Engineering</span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Fast, Reliable Repair & Maintenance to Keep Your Operations Running.</h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Unexpected breakdowns in a cold storage facility or industrial refrigeration plant don't just halt production—they put valuable inventory at risk and drive up energy costs. At Gopala Thermopacks India Pvt. Ltd., our experienced service engineers provide responsive troubleshooting, component replacement, and preventive repairs across industrial refrigeration, electrical control panels, and thermal insulation systems—helping you restore peak performance with minimal downtime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature Showcase Rows */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {repairSections.map((section, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div key={idx} className="grid lg:grid-cols-2 gap-12 items-center">
                <div className={isEven ? "lg:col-start-2" : ""}>
                <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-xs">{section.eyebrow}</span>
                <h2 className="text-3xl font-bold text-[#071A52] mt-2 mb-6">{section.title}</h2>
                <p className="text-gray-600 mb-6">{section.desc}</p>
                <ul className={`space-y-3 ${idx % 2 === 1 ? "lg:items-end" : ""}`}>
                  {section.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                      <FaCheckCircle className="text-[#FF7A00] flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                </div>
                <div className={`rounded-3xl overflow-hidden shadow-2xl h-[350px] ${isEven ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <img src={imageUrl(section.image)} alt={section.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Repair Process */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#071A52] mb-16 text-center">How Our Repair Process Works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => {
              const [title, desc] = step.split(": ");
              return (
                <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-10 h-10 bg-[#071A52] text-white rounded-full flex items-center justify-center font-bold mb-6">0{i + 1}</div>
                  <h3 className="text-lg font-bold text-[#071A52] mb-3">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#071A52] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Facing a Breakdown or Performance Drop?</h2>
          <p className="text-gray-300 mb-12 text-lg">Don’t wait for a minor fault to become a costly shutdown. Contact Gopala Thermopacks India Pvt. Ltd. for prompt repair support or ask about upgrading to a preventive Annual Maintenance Contract (AMC).</p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button onClick={() => navigate("/contact")} className="bg-[#0B3B8C] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0d47ad] transition-all">
              Book a Repair Visit
            </button>
            <a href="tel:+919838700617" className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-3">
              <FaPhoneAlt /> Call +91 98387 00617
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            {offices.map((o, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <FaMapMarkerAlt className="text-[#FF7A00] mb-3" />
                <h4 className="font-bold mb-1">{o.label}</h4>
                <p className="text-gray-300 text-xs">{o.address}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-6 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#FF7A00]" /> +91 9838700617 | +91 7232922333 | +91 8052875755 | +91 9628665656
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope className="text-[#FF7A00]" /> info@gopalathermopacks.com
            </span>
          </div>
        </div>
      </section>

      <FAQ pagePath="/repair-maintenance" />

    </div>
  );
}
