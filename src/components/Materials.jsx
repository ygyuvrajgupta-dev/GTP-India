import { motion } from "framer-motion";
import {
  FaBoxOpen,
  FaLayerGroup,
  FaThermometerHalf,
  FaSnowflake,
  FaBolt,
  FaCube,
  FaIndustry,
  FaSeedling,
} from "react-icons/fa";

const materials = [
  {
    name: "EPS / Thermocol Sheets",
    icon: <FaSeedling className="w-7 h-7" />,
    category: "Insulation",
    desc: "High-density expanded polystyrene sheets for superior thermal insulation in cold storage walls, floors, and ceilings. Available in custom thicknesses and densities.",
    features: ["Low thermal conductivity", "Moisture resistant", "Lightweight & durable", "Custom sizing available"],
    applications: ["Cold room panels", "Floor insulation", "Roof insulation", "Pipe insulation"],
  },
  {
    name: "PUF / PIR Insulated Panels",
    icon: <FaLayerGroup className="w-7 h-7" />,
    category: "Insulation",
    desc: "Factory-finished polyurethane and polyisocyanurate sandwich panels with metal facings. Engineered for rapid installation and maximum thermal efficiency.",
    features: ["Fire-retardant options", "High R-value per inch", "Cam-lock joint system", "Hygienic food-grade facings"],
    applications: ["Cold storage walls", "Clean room partitions", "Pharma cold rooms", "Ripening chambers"],
  },
  {
    name: "Insulated Pipe Sections",
    icon: <FaBoxOpen className="w-7 h-7" />,
    category: "Piping",
    desc: "Pre-fabricated insulated pipe sections for ammonia and refrigerant piping. Eliminates field insulation work and ensures consistent vapor barrier integrity.",
    features: ["Pre-fitted vapor barrier", "Ammonia compatible", "Quick-fit joints", "Factory quality controlled"],
    applications: ["Ammonia suction lines", "Liquid refrigerant lines", "Hot gas defrost lines", "Condenser water piping"],
  },
  {
    name: "Cold Storage Doors",
    icon: <FaCube className="w-7 h-7" />,
    category: "Access",
    desc: "Heavy-duty insulated hinged and sliding doors with heated frames and gaskets. Designed for high-cycle operation in sub-zero environments.",
    features: ["Heated frame & gasket", "Panic release mechanism", "View window options", "Stainless steel hardware"],
    applications: ["Blast freezers", "Chill rooms", "Pharma storage", "Processing areas"],
  },
  {
    name: "Evaporative Condensers",
    icon: <FaSnowflake className="w-7 h-7" />,
    category: "Heat Rejection",
    desc: "Energy-efficient evaporative condensers with axial or centrifugal fans. Optimized for ammonia and halocarbon refrigeration systems.",
    features: ["Low power consumption", "Corrosion-resistant coils", "Auto water treatment", "Low noise operation"],
    applications: ["Central plant rooms", "District cooling", "Industrial refrigeration", "Ice plants"],
  },
  {
    name: "Cooling Towers",
    icon: <FaThermometerHalf className="w-7 h-7" />,
    category: "Heat Rejection",
    desc: "Induced and forced draft cooling towers in FRP and steel construction. Designed for process cooling and condenser water applications.",
    features: ["FRP corrosion-proof body", "High-efficiency fills", "Drift eliminators", "Modular design"],
    applications: ["HVAC condenser water", "Process cooling", "Power plant cooling", "Data center cooling"],
  },
  {
    name: "Electric Control Panels",
    icon: <FaBolt className="w-7 h-7" />,
    category: "Electrical",
    desc: "Custom-designed PLC-based control panels for complete refrigeration plant automation. IEC/UL compliant with remote monitoring capability.",
    features: ["PLC + HMI integration", "VFD for compressors", "Energy monitoring", "SCADA/BMS ready"],
    applications: ["Central plant control", "Multi-compressor sequencing", "Cold room automation", "Remote monitoring"],
  },
  {
    name: "Compressor Units",
    icon: <FaIndustry className="w-7 h-7" />,
    category: "Compressors",
    desc: "Ammonia and halocarbon compressor packages with open-type and semi-hermetic options. Complete with oil management and safety systems.",
    features: ["Oil separator & cooler", "Capacity control", "Safety shutdowns", "Vibration isolation"],
    applications: ["Central refrigeration plants", "Process cooling", "Ice manufacturing", "Cold storage clusters"],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Materials() {
  return (
    <section id="materials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center justify-center gap-2"
          >
            <span className="w-8 h-0.5 bg-[#FF7A00]" />
            Premium Materials & Components for Industrial Refrigeration
            <span className="w-8 h-0.5 bg-[#FF7A00]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0B3B8C] mb-6"
          >
            Premium{" "}
            <span className="text-[#FF7A00]">Materials</span>{" "}
            for Industrial Cooling
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-4 max-w-3xl mx-auto text-lg"
          >
            Sourced from verified suppliers and manufactured to exacting standards — every component that goes into a Gopala Thermopacks system is selected for reliability, efficiency, and long service life. From PUF/PIR panels and EPS insulation to compressors and control panels, we supply the complete material ecosystem for cold storage and industrial refrigeration projects across India.
          </motion.p>
        </div>

        {/* Materials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {materials.map((material, i) => (
            <motion.div
              key={material.name}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 25px 50px rgba(11,59,140,0.15)" }}
              className="industrial-card p-6 flex flex-col h-full group cursor-default"
            >
              <div className="mb-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="icon-container w-14 h-14">
                    {material.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-md">
                    {material.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0B3B8C] mb-3 group-hover:text-[#FF7A00] transition-colors">
                  {material.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                  {material.desc}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-xs font-semibold text-[#0B3B8C] uppercase tracking-wider mb-3">Key Features</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  {material.features.map((feat, fi) => (
                    <li key={fi} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00] flex-shrink-0 mt-1.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <h4 className="text-xs font-semibold text-[#0B3B8C] uppercase tracking-wider mb-3">Applications</h4>
                <div className="flex flex-wrap gap-1.5">
                  {material.applications.map((app, ai) => (
                    <span
                      key={ai}
                      className="text-xs px-2.5 py-1 bg-slate-50 text-slate-600 rounded border border-slate-200"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Need help selecting the right materials for your project? Our engineering team can specify the optimal components for your application.
          </p>
          <button
            onClick={() => window.location.href = `${import.meta.env.BASE_URL}contact`}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0B3B8C] text-white font-semibold rounded-lg hover:bg-[#082f5c] transition-all shadow-lg"
          >
            Talk to an Engineer <span>→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}