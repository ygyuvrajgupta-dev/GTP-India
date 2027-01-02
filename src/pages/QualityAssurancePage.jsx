import { motion } from "framer-motion";
import { FaPhoneAlt, FaCheckCircle, FaMapMarkerAlt, FaEnvelope, FaShieldAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

const assetUrl = (file) => `${import.meta.env.BASE_URL}web_info_images/Quality Assurancs/${encodeURIComponent(file)}`;

const qualityPolicy = [
  "Sourcing raw materials from reliable and reputed vendors only",
  "Supervising the entire manufacturing process at every level",
  "Incorporating advanced technology and upgraded infrastructure",
  "Employing skilled and experienced professionals",
  "Maintaining rigorous engineering quality check practices",
  "Swiftly responding to customer complaints and requirements",
];

const inProcessSteps = [
  {
    num: "01",
    title: "Raw Material Verification",
    desc: "Strict procurement from verified and reputed suppliers with batch-level inspection.",
  },
  {
    num: "02",
    title: "In-Process Supervision",
    desc: "Skilled professionals overseeing fabrication, assembly, and insulation density at every layer.",
  },
  {
    num: "03",
    title: "Final Qualification & Dispatch",
    desc: "Engineering quality checks, systematic warehousing, and protective industrial packaging.",
  },
];

const clients = [
  "Indian Air Force",
  "Indian Railways",
  "NTPC",
  "Indian Oil",
  "Britannia",
  "Parle",
  "Aditya Birla Group",
  "Hawkins",
  "Superhouse Group",
  "Lohia Group",
  "Advanced Training Institute",
];

const offices = [
  { label: "Corporate Office", address: "85/1-2, Block-9, Govind Nagar, Kanpur – 208006, Uttar Pradesh, India" },
  { label: "Facility", address: "1884 Maharajpur, Kanpur Nagar, Kanpur" },
  { label: "Branch Office", address: "510, 5th Floor, Suratwala Mark Plazzo, Opp. Hotel Courtyard Marriott, Hinjewadi – Wakad Road, Pune – 411057" },
];

export default function QualityAssurancePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      <SEO />
      {/* 1. Hero Section (Split Layout with Cutout Character) */}
      <section className="relative bg-[#0F2B5B] text-white overflow-hidden py-16 md:py-24">
        {/* Subtle background glow & accents */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#F97316] via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Side (Text) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-[#F97316] text-white font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full">
                <FaShieldAlt className="text-xs" />
                <span>ISO-CERTIFIED STANDARDS & ENGINEERING RIGOR</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Quality Built Into Every Layer—From Raw Material to Final Dispatch.
              </h1>

              <p className="text-gray-200 text-base md:text-lg leading-relaxed">
                At Gopala Thermopacks India Pvt. Ltd., quality is not an afterthought—it is the foundation of every refrigeration plant, electrical control panel, and insulation system we deliver. Operating under ISO-certified Quality and Environment Management Systems, our team supervises every stage of production so your facility runs safely, efficiently, and reliably year after year.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => navigate("/contact")}
                  className="bg-[#F97316] text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-orange-600 transition-all shadow-lg"
                >
                  Request Specifications
                </button>
                <a
                  href="tel:+919838700617"
                  className="border-2 border-white/40 text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-white/10 transition-all flex items-center gap-3"
                >
                  <FaPhoneAlt /> Call +91 98387 00617
                </a>
              </div>
            </motion.div>

            {/* Right Side (Cutout Character) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 relative flex justify-center items-end"
            >
              {/* Geometric accent shape behind character */}
              <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-[#F97316]/30 to-[#0F2B5B] blur-2xl -z-10 bottom-0" />
              <div className="absolute inset-x-8 bottom-0 h-4/5 bg-white/5 border border-white/10 rounded-3xl -z-10 backdrop-blur-sm" />

              <img
                src={assetUrl("correct charecter.png")}
                alt="Gopala Thermopacks Quality Engineering Specialist"
                className="w-full max-w-md h-auto object-contain drop-shadow-2xl relative z-10 hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Quality Policy Highlight Strip (Editorial Callout Band) */}
      <section className="bg-[#F8FAFC] py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white p-8 md:p-12 rounded-2xl border-l-8 border-l-[#F97316] border border-slate-200 shadow-sm">
            <span className="text-[#F97316] font-bold text-xs uppercase tracking-widest block mb-2">
              Our Commitment to Excellence
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0F2B5B] mb-6">
              6-Point Corporate Quality Policy
            </h2>

            <div className="grid md:grid-cols-2 gap-x-10 gap-y-4">
              {qualityPolicy.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#F97316] text-base mt-1 flex-shrink-0" />
                  <span className="text-slate-700 font-semibold text-sm md:text-base leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Alternating Feature Rows */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          {/* Row 1 — Image Left / Text Right */}
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 h-[380px] bg-slate-100">
              <img
                src={assetUrl("check 1.png")}
                alt="EPS Thermal Testing Lab and Quality Checking"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="space-y-6">
              <span className="text-[#F97316] font-bold text-xs uppercase tracking-widest block">
                TECHNICAL TESTING & R&D
              </span>
              <h2 className="text-3xl font-bold text-[#0F2B5B]">
                Dedicated Quality Checking & R&D-Led Improvement
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Before any product or assembly moves to dispatch, it passes through our dedicated quality checking unit. Backed by promoters who actively lead our R&D department, our experts evaluate insulation density, thermal integrity, dimensional accuracy, and electrical safety—continuously refining designs for lower energy consumption and longer service life.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                  <FaCheckCircle className="text-[#F97316] flex-shrink-0" />
                  Evaluated insulation density & thermal resistance testing
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                  <FaCheckCircle className="text-[#F97316] flex-shrink-0" />
                  Promoter-led R&D continuously upgrading energy efficiency
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                  <FaCheckCircle className="text-[#F97316] flex-shrink-0" />
                  Dimensional precision and electrical load safety qualification
                </li>
              </ul>
            </div>
          </div>

          {/* Row 2 — Text Left / Image Right */}
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="space-y-6 lg:col-start-1">
              <span className="text-[#F97316] font-bold text-xs uppercase tracking-widest block">
                PROTECTION BEYOND THE FACTORY
              </span>
              <h2 className="text-3xl font-bold text-[#0F2B5B]">
                Organized Warehousing, Crating & Safe Dispatch
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Once products qualify in our final quality check, they are stored systematically in our commodious warehousing unit and prepared by our dedicated packaging team using heavy-duty crating to prevent transit damage. Even after delivery, our commitment continues with responsive technical support and rapid complaint resolution.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                  <FaCheckCircle className="text-[#F97316] flex-shrink-0" />
                  Systematic storage in a spacious industrial warehousing unit
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                  <FaCheckCircle className="text-[#F97316] flex-shrink-0" />
                  Heavy-duty industrial crating to withstand transit stress
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-semibold text-sm">
                  <FaCheckCircle className="text-[#F97316] flex-shrink-0" />
                  Post-delivery technical assistance & fast resolution response
                </li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 h-[380px] bg-slate-100 lg:col-start-2 lg:row-start-1">
              <img
                src={assetUrl("check 1 W.png")}
                alt="Warehouse, Crating and Dispatch Verification"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. In-Process Manufacturing & Sourcing Overview (Clean 3-Step Horizontal Timeline) */}
      <section className="bg-[#F8FAFC] py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#F97316] font-bold text-xs uppercase tracking-widest block mb-2">
              End-to-End Control
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F2B5B]">
              In-Process Quality Workflow
            </h2>
          </div>

          <div className="relative grid md:grid-cols-3 gap-10">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-7 left-[15%] right-[15%] h-0.5 bg-slate-300 -z-0" />

            {inProcessSteps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#0F2B5B] text-white border-4 border-white shadow-md flex items-center justify-center font-bold text-lg">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-[#0F2B5B] pt-2">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trust & Client Band */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
            Trusted Across India Since 2007
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-slate-600 font-semibold text-sm md:text-base">
            {clients.map((c, idx) => (
              <span key={idx} className="flex items-center gap-3">
                <span className="hover:text-[#0F2B5B] transition-colors">{c}</span>
                {idx < clients.length - 1 && <span className="text-slate-300">•</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#0F2B5B] text-white rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#F97316]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Looking for ISO-Certified Quality & Dependable Engineering?
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                Connect with our team to request product specifications, quality documentation, or a tailored proposal for your upcoming project.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <button
                  onClick={() => navigate("/contact")}
                  className="bg-[#F97316] text-white font-bold text-base px-10 py-4 rounded-xl hover:bg-orange-600 transition-all shadow-lg"
                >
                  Request Specifications
                </button>
                <a
                  href="tel:+919838700617"
                  className="border-2 border-white/40 text-white font-bold text-base px-10 py-4 rounded-xl hover:bg-white/10 transition-all flex items-center gap-3"
                >
                  <FaPhoneAlt /> Call +91 98387 00617
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Clean Footer Contact Snippet */}
      <section className="bg-[#F8FAFC] py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {offices.map((o, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                <div className="flex items-center gap-2 text-[#F97316] font-bold text-sm">
                  <FaMapMarkerAlt />
                  <span>{o.label}</span>
                </div>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed">{o.address}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-slate-200 text-xs md:text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#F97316]" />
              <span>+91 9838700617 | +91 7232922333 | +91 8052875755 | +91 9628665656</span>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-[#F97316]" />
              <span>info@gopalathermopacks.com</span>
            </div>
          </div>
        </div>
      </section>

      <FAQ pagePath="/quality-assurance" />

    </div>
  );
}
