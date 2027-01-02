import { motion } from "framer-motion";
import { FaCheckCircle, FaAward, FaUsers, FaLeaf, FaBuilding, FaIndustry, FaShieldAlt, FaMapMarkerAlt } from "react-icons/fa";

const features = [
  { icon: <FaLeaf />, title: "Low Power Consumption", desc: "Energy-efficient systems that reduce operational costs by up to 30%." },
  { icon: <FaAward />, title: "Superior Quality", desc: "ISO 9001:2015 certified materials and components throughout." },
  { icon: <FaCheckCircle />, title: "Easy Installation", desc: "Designed for rapid deployment with minimal downtime." },
  { icon: <FaUsers />, title: "Long Service Life", desc: "Built to last with 24/7 after-sales support across India." },
];

const companyHighlights = [
  { icon: <FaBuilding />, title: "35+ Years Experience", desc: "Established in 2007, serving India's leading industrial brands" },
  { icon: <FaIndustry />, title: "500+ Projects Delivered", desc: "Cold storage plants, refrigeration systems, and turnkey projects across India" },
  { icon: <FaShieldAlt />, title: "ISO 9001:2015 Certified", desc: "Quality and Environment Management Systems certified" },
  { icon: <FaMapMarkerAlt />, title: "Pan-India Service Network", desc: "Offices in Kanpur (HQ), Maharajpur, and Pune with field engineers nationwide" }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="py-28 bg-pattern-dots overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2"
            >
              <span className="w-8 h-0.5 bg-[#FF7A00] inline-block" />
              About Us
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-[#0B3B8C] leading-tight mb-6"
            >
              Delivering Reliable{" "}
              <span className="text-[#FF7A00]">Refrigeration</span>{" "}
              Since 2007
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-gray-600 leading-8 text-lg mb-5"
            >
              Gopala Thermopacks India Pvt. Ltd. is a trusted manufacturer,
              exporter, and service provider of advanced cold storage plants,
              industrial refrigeration systems, compressors, evaporative
              condensers, and cooling equipment.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-gray-600 leading-8 text-lg mb-10"
            >
              With a highly skilled team of engineers and technicians, we provide energy-efficient, durable,
              and high-performance cooling solutions for food processing, dairy,
              pharmaceuticals, agricultural produce, and industrial applications across India.
            </motion.p>

            {/* Company Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4 mb-10"
            >
              {companyHighlights.map((h, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 flex gap-4 items-start"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF7A00]/10 text-[#FF7A00] flex items-center justify-center text-lg flex-shrink-0">
                    {h.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#071A52] text-base">{h.title}</h3>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Feature cards */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2"
            >
              <span className="w-8 h-0.5 bg-[#FF7A00] inline-block" />
              Our Core Strengths
            </motion.p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ scale: 1.04, y: -4, boxShadow: "0 20px 40px rgba(11,59,140,0.12)" }}
                  className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 flex gap-4 items-start cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0B3B8C]/10 text-[#0B3B8C] flex items-center justify-center text-lg flex-shrink-0">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0B3B8C] text-base">{f.title}</h3>
                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>

          {/* Right — image placeholder with animated border */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >

            {/* Decorative ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-3xl border-2 border-dashed border-[#0B3B8C]/20"
            />

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              animate={{ y: [0, -8, 0] }}
              className="absolute -top-6 -right-6 z-10 bg-[#FF7A00] text-white rounded-2xl px-5 py-3 shadow-2xl text-center"
            >
              <div className="text-2xl font-bold">ISO</div>
              <div className="text-xs font-semibold">9001:2015</div>
            </motion.div>

            {/* Second badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              animate={{ y: [0, 8, 0] }}
              className="absolute -bottom-6 -left-6 z-10 bg-[#071A52] text-white rounded-2xl px-5 py-3 shadow-2xl text-center"
            >
              <div className="text-2xl font-bold">35+</div>
              <div className="text-xs font-semibold">Yrs. Experience</div>
            </motion.div>

            {/* Main image */}
            <div className="about-image-wrap h-[520px] rounded-3xl relative">
              <div className="h-full rounded-3xl overflow-hidden relative">
                <img
                  src={`${import.meta.env.BASE_URL}about/company-image.png`}
                  alt="Gopala Thermopacks factory"
                  className="w-full h-full object-cover about-image"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A52]/40 via-transparent to-[#0B3B8C]/10 pointer-events-none" />
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
