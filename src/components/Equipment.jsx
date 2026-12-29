import { motion } from "framer-motion";
import { FaSnowflake, FaIndustry, FaWind, FaThermometerHalf, FaBolt } from "react-icons/fa";

const equipment = [
  { name: "Ammonia Compressors", icon: <FaSnowflake className="w-6 h-6" />, type: "Compressor", desc: "High-efficiency ammonia compressors for large-scale industrial refrigeration." },
  { name: "Bitzer Compressors", icon: <FaIndustry className="w-6 h-6" />, type: "Compressor", desc: "German-engineered Bitzer compressors for reliable cooling performance." },
  { name: "Evaporative Condensers", icon: <FaWind className="w-6 h-6" />, type: "Condenser", desc: "Energy-efficient evaporative condensers for heat rejection in refrigeration systems." },
  { name: "Cooling Towers", icon: <FaWind className="w-6 h-6" />, type: "Cooling", desc: "Industrial cooling towers for water-cooled refrigeration and HVAC systems." },
  { name: "Electric Control Panels", icon: <FaBolt className="w-6 h-6" />, type: "Electrical", desc: "Custom electrical control panels for automated refrigeration system operation." },
  { name: "Evaporators", icon: <FaThermometerHalf className="w-6 h-6" />, type: "Cooling", desc: "High-performance evaporators for cold storage and refrigeration applications." },
];

export default function Equipment() {
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section id="equipment" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center justify-center gap-2"
          >
            <span className="w-8 h-0.5 bg-[#FF7A00]" /> Industrial Equipment <span className="w-8 h-0.5 bg-[#FF7A00]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0B3B8C] mb-6"
          >
            Premium{" "}
            <span className="text-[#FF7A00]">Refrigeration</span>{" "}
            Equipment
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg"
          >
            High-quality refrigeration equipment engineered for reliability, efficiency, and long service life.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {equipment.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="industrial-card p-6 flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="icon-container">
                    {item.icon}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md">
                    {item.type}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0a192f] mb-2 group-hover:text-[#ff7a00] transition-colors">{item.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.desc}</p>
              </div>
              <div className="text-sm font-semibold text-[#ff7a00] flex items-center gap-1">
                Specifications <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}