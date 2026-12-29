import { motion } from "framer-motion";
import { FaSnowflake, FaIndustry, FaFlask, FaBox, FaUtensils, FaCapsules } from "react-icons/fa";

const industries = [
  { name: "Food Processing", icon: <FaBox className="w-6 h-6" />, color: "#0B3B8C" },
  { name: "Dairy & Milk", icon: <FaUtensils className="w-6 h-6" />, color: "#5B9BD5" },
  { name: "Pharmaceuticals", icon: <FaCapsules className="w-6 h-6" />, color: "#FF7A00" },
  { name: "Chemicals", icon: <FaFlask className="w-6 h-6" />, color: "#071A52" },
  { name: "Cold Storage", icon: <FaSnowflake className="w-6 h-6" />, color: "#0B3B8C" },
  { name: "Industrial Manufacturing", icon: <FaIndustry className="w-6 h-6" />, color: "#5B9BD5" },
];

export default function Industries() {
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section id="industries" className="py-24 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center justify-center gap-2"
          >
            <span className="w-8 h-0.5 bg-[#FF7A00]" /> Industries We Serve <span className="w-8 h-0.5 bg-[#FF7A00]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0B3B8C] mb-6"
          >
            Trusted Across{" "}
            <span className="text-[#FF7A00]">Multiple Industries</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg"
          >
            Customised cooling solutions designed for the unique requirements of every industry we serve.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="industrial-card p-6 flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="icon-container mb-4">
                {ind.icon}
              </div>
              <h3 className="text-base font-bold text-[#0a192f] group-hover:text-[#ff7a00] transition-colors">{ind.name}</h3>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-[#0B3B8C] mb-6">Why Industries Choose Us</h3>
            <ul className="space-y-4 text-gray-600 text-lg">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00] flex-shrink-0" />
                ISO 9001:2015 certified quality standards
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00] flex-shrink-0" />
                35+ years of industrial refrigeration expertise
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00] flex-shrink-0" />
                Turnkey project execution from design to commissioning
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00] flex-shrink-0" />
                24/7 after-sales support and AMC services
              </li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="about-image-wrap h-[400px] rounded-3xl relative overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}about/company-image.png`}
                alt="Industrial refrigeration equipment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071A52]/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg">
                <h4 className="text-xl font-bold text-[#0B3B8C]">Custom Cooling Solutions</h4>
                <p className="text-gray-600 text-sm">Designed for your industry-specific requirements</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}