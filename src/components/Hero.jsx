import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "Gopala Thermopacks India Pvt. Ltd. | Cold Storage & Industrial Refrigeration Solutions";
  }, []);

  return (
    <section id="home" className="relative min-h-[85vh] flex items-center bg-[#071A52] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Small keyword above hero */}
            <div className="inline-block bg-[#0B3B8C] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              TURNKEY PROJECT SOLUTIONS
            </div>

            <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight mb-8">
              Engineering certainty for <br />
              <span className="text-white/90">industrial cooling systems</span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl max-w-2xl leading-relaxed mb-12">
              End-to-end turnkey cold storage and industrial refrigeration execution — covering complete design, engineering, manufacturing, installation, commissioning and long-term maintenance.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/services")}
                className="bg-[#0B3B8C] text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-[#0d47ad] transition-all"
              >
                Explore Our Solutions →
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/turnkey-projects")}
                className="bg-[#FF7A00] text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-orange-600 transition-all"
              >
                Explore Turnkey Projects →
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/contact")}
                className="border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-all"
              >
                Request a Quote
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
