import { motion } from "framer-motion";
import { FaTools, FaSnowflake, FaCogs, FaWrench, FaIndustry, FaShieldAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: FaSnowflake,
    title: "Cold Storage Installation",
    description: "Complete design, supply, installation, and commissioning of cold storage plants for vegetables, fruits, seeds, dairy, pharmaceuticals, and frozen food storage. Custom temperature ranges from +15°C to -40°C.",
    color: "#0B3B8C",
    path: "/cold-storage-installation",
    keywords: ["cold storage installation India", "cold storage plant construction", "vegetable cold storage", "pharmaceutical cold storage", "fruit ripening chamber"]
  },
  {
    icon: FaTools,
    title: "AMC Services",
    description: "Comprehensive Annual Maintenance Contracts for cold storage and industrial refrigeration plants. Includes preventive maintenance, compressor servicing, electrical panel checks, insulation audits, and 24/7 breakdown support across India.",
    color: "#FF7A00",
    path: "/amc-services",
    keywords: ["cold storage AMC services", "annual maintenance contract refrigeration", "compressor maintenance", "refrigeration plant AMC", "preventive maintenance cold storage"]
  },
  {
    icon: FaCogs,
    title: "Industrial Refrigeration",
    description: "Advanced industrial refrigeration systems for food processing, dairy, and pharmaceutical industries. Ammonia compressors, evaporative condensers, cooling towers, air cooling units, and refrigerant handling components.",
    color: "#0B3B8C",
    path: "/industrial-refrigeration",
    keywords: ["industrial refrigeration systems India", "ammonia compressor manufacturer", "evaporative condensers", "industrial cooling towers", "refrigeration machinery supplier"]
  },
  {
    icon: FaWrench,
    title: "Repair & Maintenance",
    description: "Expert repair and maintenance for industrial refrigeration plants and cold storage facilities. Compressor overhaul, condenser repair, electrical panel troubleshooting, insulation repair, and air handling system servicing.",
    color: "#FF7A00",
    path: "/repair-maintenance",
    keywords: ["industrial refrigeration repair", "cold storage repair services", "compressor overhaul", "refrigeration plant maintenance", "electrical panel repair"]
  },
  {
    icon: FaIndustry,
    title: "Plant Engineering",
    description: "Custom plant engineering solutions for cold storage and industrial refrigeration. Refrigeration plant design, electrical control panel engineering, thermal insulation systems, and end-to-end project execution with ISO-certified quality.",
    color: "#0B3B8C",
    path: "/plant-engineering",
    keywords: ["plant engineering services India", "cold storage engineering", "industrial refrigeration design", "electrical control panel engineering", "thermal insulation engineering"]
  },
  {
    icon: FaShieldAlt,
    title: "Quality Assurance",
    description: "ISO 9001:2015 certified quality assurance for industrial refrigeration and cold storage systems. 6-point quality policy, in-process testing, R&D-led improvement, organized warehousing, trusted by Indian Railways, NTPC, Britannia & more.",
    color: "#FF7A00",
    path: "/quality-assurance",
    keywords: ["ISO 9001 cold storage manufacturer", "quality assurance refrigeration", "cold storage testing standards", "ISO certified refrigeration company", "quality control industrial cooling"]
  },
];

export default function Services({ limit }) {
  const navigate = useNavigate();
  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#071A52] mb-4">What we do</h2>
          <div className="w-20 h-1 bg-[#0B3B8C] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onClick={() => navigate(service.path)}
                className="bg-[#f8fafc] p-10 rounded-xl transition-all border border-transparent hover:border-[#e2e8f0] group cursor-pointer h-full"
              >
                <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center text-2xl text-[#0B3B8C] mb-8 shadow-sm group-hover:bg-[#0B3B8C] group-hover:text-white transition-all">
                  <Icon />
                </div>

                <h3 className="text-2xl font-bold text-[#071A52] mb-4 group-hover:text-[#0B3B8C] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-8">
                  {service.description}
                </p>

                <div className="inline-flex items-center gap-2 text-[#0B3B8C] font-bold group-hover:translate-x-1 transition-transform">
                  Learn more →
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
