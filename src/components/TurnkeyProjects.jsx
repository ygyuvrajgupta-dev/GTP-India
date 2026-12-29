import { motion } from "framer-motion";
import { FaSnowflake, FaIndustry, FaWarehouse, FaBuilding, FaTools, FaCheckCircle } from "react-icons/fa";

const projects = [
  {
    title: "Cold Storage Plant - Food Processing",
    location: "Kanpur, Uttar Pradesh",
    capacity: "5000 MT Capacity",
    icon: <FaSnowflake className="w-6 h-6" />,
    description: "Complete turnkey cold storage solution with ammonia-based refrigeration system for a leading food processing company.",
  },
  {
    title: "Pharmaceutical Cold Room",
    location: "Delhi NCR",
    capacity: "2000 MT Capacity",
    icon: <FaBuilding className="w-6 h-6" />,
    description: "Temperature-controlled pharmaceutical cold storage with 24/7 monitoring and backup power systems.",
  },
  {
    title: "Industrial Refrigeration System",
    location: "Pune, Maharashtra",
    capacity: "3000 MT Capacity",
    icon: <FaIndustry className="w-6 h-6" />,
    description: "Large-scale industrial refrigeration system for dairy processing plant with multiple cooling zones.",
  },
  {
    title: "Fruit Ripening Chamber",
    location: "Nagpur, Maharashtra",
    capacity: "1500 MT Capacity",
    icon: <FaWarehouse className="w-6 h-6" />,
    description: "Ethylene-based fruit ripening chambers with precise temperature and humidity control.",
  },
];

export default function TurnkeyProjects() {
  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section id="turnkey-projects" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center justify-center gap-2"
          >
            <span className="w-8 h-0.5 bg-[#FF7A00]" /> Turnkey Projects <span className="w-8 h-0.5 bg-[#FF7A00]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0B3B8C] mb-6"
          >
            Complete{" "}
            <span className="text-[#FF7A00]">Turnkey</span>{" "}
            Solutions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg"
          >
            End-to-end project execution from design and engineering to installation and commissioning.
          </motion.p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, boxShadow: "0 30px 60px rgba(11,59,140,0.15)" }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group hover:border-[#0B3B8C]/50 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-[#071A52] via-[#0B3B8C] to-[#071A52] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <div className="text-5xl text-white/20 relative z-10">{project.icon}</div>
                <div className="absolute bottom-4 right-4 bg-[#FF7A00] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  Turnkey
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
                  <span className="text-sm font-medium text-gray-600">{project.location}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0B3B8C] mb-2 group-hover:text-[#FF7A00] transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex items-center justify-between text-xs font-bold text-[#0B3B8C] uppercase tracking-wider">
                  <span>{project.capacity}</span>
                  <span className="flex items-center gap-1">View Details <span>→</span></span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 bg-[#0B3B8C] text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-900/30 hover:bg-[#082f5c] transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            Discuss Your Project <span>→</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}