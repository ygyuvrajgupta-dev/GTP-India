import { motion } from "framer-motion";
import { FaCamera, FaImages, FaFolderOpen } from "react-icons/fa";

const galleryItems = [
  { title: "Cold Storage Installation", category: "Installation", icon: <FaCamera className="w-5 h-5" /> },
  { title: "Compressor Setup", category: "Equipment", icon: <FaImages className="w-5 h-5" /> },
  { title: "Turnkey Project Site", category: "Turnkey", icon: <FaFolderOpen className="w-5 h-5" /> },
  { title: "Cooling Tower Project", category: "Cooling", icon: <FaCamera className="w-5 h-5" /> },
  { title: "Control Panel Wiring", category: "Electrical", icon: <FaImages className="w-5 h-5" /> },
  { title: "Client Facility Visit", category: "Client", icon: <FaFolderOpen className="w-5 h-5" /> },
];

export default function Gallery() {
  const itemVariants = { hidden: { opacity: 0, y: 30, scale: 0.9 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section id="gallery" className="py-24 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF7A00] font-bold uppercase tracking-widest text-sm mb-4 flex items-center justify-center gap-2"
          >
            <span className="w-8 h-0.5 bg-[#FF7A00]" /> Gallery <span className="w-8 h-0.5 bg-[#FF7A00]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-[#0B3B8C] mb-6"
          >
            Project{" "}
            <span className="text-[#FF7A00]">Gallery</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg"
          >
            A glimpse of our completed projects, installations, and client facilities across India.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group transition-all duration-300"
            >
              <div className="h-56 bg-gradient-to-br from-[#071A52] via-[#0B3B8C] to-[#071A52] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <div className="text-6xl text-white/20 relative z-10">{item.icon}</div>
                <div className="absolute bottom-3 left-3 bg-[#FF7A00] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                  {item.category}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#0B3B8C] mb-2 group-hover:text-[#FF7A00] transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-sm">Professional installation and project documentation</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}