import { motion } from "framer-motion";
import { FaPhoneAlt, FaCheckCircle, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const engineeringSections = [
  {
    title: "Refrigeration Plant Design & Engineering",
    eyebrow: "System Architecture & Planning",
    desc: "Every facility has distinct cooling loads, ambient conditions, and operational targets. Our designing department engineers complete refrigeration plant layouts—carefully sizing compressors, evaporative condensers, air cooling units, ammonia receivers, and insulated piping to deliver low power consumption, easy maintenance, and long service life.",
    bullets: [
      "Custom layout planning for Food Cold Storage, CA Storage, and Ripening Chambers",
      "Integration of industrial ammonia, high-speed, Bitzer, ELGI, and water-cooled systems",
      "Heat-rejection engineering with evaporative condensers and cooling towers"
    ],
    image: "Plant 1.png"
  },
  {
    title: "Modern Manufacturing Infrastructure & R&D",
    eyebrow: "In-House Production Strength",
    desc: "Our manufacturing unit is built to support consistent industrial output with specially designed imported machinery and organized sub-departments. With our promoters actively leading the R&D department, our team continuously refines product models and production techniques to stay aligned with modern cooling and insulation technologies.",
    bullets: [
      "Spacious manufacturing unit backed by dedicated Design, R&D, and Quality departments",
      "Organized warehousing for systematic storage of machinery and accessories",
      "Raw materials sourced strictly from reliable and reputed vendors"
    ],
    image: "Plant 2.png"
  },
  {
    title: "Electrical & Control Panel Engineering",
    eyebrow: "Power Distribution & Control",
    desc: "Safe, stable electrical infrastructure is essential for continuous refrigeration plant operation. We engineer and supply industrial-grade electrical control panels designed to regulate motor loads, improve power factor, safeguard machinery, and streamline plant automation across demanding operating environments.",
    bullets: [
      "AMF Panels & APFC Panels for uninterrupted power management",
      "MCC Panels, Electric Control Panels, and Distribution Panels",
      "Pump Control Panels and Meter Panel Boards built for reliable operation"
    ],
    image: "Plant 3.png"
  },
  {
    title: "Thermal Insulation & Building Envelope",
    eyebrow: "Energy Efficiency & Structural Protection",
    desc: "Thermal stress and heat ingress can quickly inflate electricity bills and shorten the life of a building structure. Our engineering approach integrates high-density EPS insulation sheets, interlocking KOOLTILES for roof overdeck insulation, and molded EPS pipe sections—protecting structures while reducing HVAC energy costs.",
    bullets: [
      "Building, wall, and roof insulation using high-density EPS and ICF technology",
      "Molded EPS pipe sections for cold and dual-temperature pipelines",
      "Designed to minimize condensation, dripping, corrosion, and thermal cracking"
    ],
    image: "Plant 4.png"
  },
  {
    title: "Quality Assurance & ISO Standards",
    eyebrow: "Multi-Stage Quality Assurance",
    desc: "Reliability is engineered at every stage. As an ISO-certified company for both Quality and Environment Management Systems, we supervise the entire manufacturing process and subject finished equipment to strict engineering quality checks before dispatch.",
    bullets: [
      "ISO-certified Quality and Environment Management Systems",
      "Multi-layer supervision of manufacturing by skilled professionals",
      "Final quality qualification and rapid resolution of requirements"
    ],
    image: "Plant 5.png"
  }
];

const lifecycleSteps = [
  "Requirement Assessment & Designing: Understanding capacity, temperature requirements, and site conditions.",
  "Manufacturing & Component Sourcing: Producing key assemblies in-house and sourcing from reputed vendors.",
  "Quality Verification: Conducting engineering checks across panels, valves, and electrical assemblies.",
  "On-Site Execution & Support: Installing, commissioning, and supporting plants with dedicated technical teams."
];

const offices = [
  { label: "Corporate Office", address: "85/1-2, Block-9, Govind Nagar, Kanpur – 208006, Uttar Pradesh, India" },
  { label: "Facility", address: "1884 Maharajpur, Kanpur Nagar, Kanpur" },
  { label: "Branch Office", address: "510, 5th Floor, Suratwala Mark Plazzo, Opp. Hotel Courtyard Marriott, Hinjewadi – Wakad Road, Pune – 411057" },
];

const imageUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/Plant Engineering/${encodeURIComponent(file)}`;

export default function PlantEngineeringPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={imageUrl("Plant 1.png")} alt="Engineering Excellence" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <span className="bg-[#FF7A00] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">Infrastructure & Engineering</span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Engineering Reliable Cold-Chain & Industrial Plants from the Ground Up.</h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Behind every dependable cold storage facility and industrial refrigeration system stands disciplined engineering, modern manufacturing infrastructure, and rigorous quality assurance. At Gopala Thermopacks India Pvt. Ltd., we combine a spacious production facility, dedicated design departments, and experienced field engineers to deliver high-efficiency refrigeration plants, thermal insulation systems, and custom electrical infrastructure.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {engineeringSections.map((row, idx) => {
            const flipped = idx % 2 === 1;
            return (
              <div key={idx} className="grid lg:grid-cols-2 gap-16 items-center">
                <div className={flipped ? "lg:col-start-2" : ""}>
                  <span className="text-[#FF7A00] font-bold uppercase tracking-widest text-xs">{row.eyebrow}</span>
                  <h2 className="text-3xl font-bold text-[#071A52] mt-2 mb-6">{row.title}</h2>
                  <p className="text-gray-600 mb-8 leading-relaxed">{row.desc}</p>
                  <ul className="space-y-4">
                    {row.bullets.map((b, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-700 bg-[#f8fafc] p-4 rounded-xl border border-slate-100">
                        <FaCheckCircle className="text-[#FF7A00] flex-shrink-0" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`h-[400px] rounded-3xl overflow-hidden shadow-2xl ${flipped ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <img src={imageUrl(row.image)} alt={row.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#071A52] mb-16 text-center">End-to-End Engineering Workflow</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {lifecycleSteps.map((step, i) => {
              const [title, desc] = step.split(": ");
              return (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="text-[#FF7A00] font-bold text-4xl mb-6">0{i + 1}</div>
                  <h3 className="text-lg font-bold text-[#071A52] mb-3">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#071A52] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Have a Plant or Engineering Requirement?</h2>
          <p className="text-gray-300 mb-12 text-lg">Connect with our engineering team to discuss your technical specifications, plant capacity, or custom manufacturing needs.</p>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button onClick={() => navigate("/contact")} className="bg-[#0B3B8C] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0d47ad] transition-all">Discuss Your Project</button>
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
        </div>
      </section>

      <FAQ pagePath="/plant-engineering" />

    </div>
  );
}
