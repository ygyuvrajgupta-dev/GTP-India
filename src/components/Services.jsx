import { motion } from "framer-motion";
import { FaTools, FaSnowflake, FaCogs, FaWrench, FaIndustry, FaShieldAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: FaSnowflake,
    title: "Cold Storage Installation",
    description: "Complete design, supply and installation of cold storage plants for industrial and commercial applications.",
    color: "#0B3B8C",
    path: "/cold-storage-installation"
  },
  {
    icon: FaTools,
    title: "AMC Services",
    description: "Annual Maintenance Contracts to ensure long-term performance and reliability of your systems.",
    color: "#FF7A00",
    path: "/amc-services"
  },
  {
    icon: FaCogs,
    title: "Industrial Refrigeration",
    description: "Advanced refrigeration systems for food processing, dairy and pharmaceutical industries.",
    color: "#0B3B8C",
    path: "/industrial-refrigeration"
  },
  {
    icon: FaWrench,
    title: "Repair & Maintenance",
    description: "Expert maintenance and repair solutions for compressors and all cooling equipment.",
    color: "#FF7A00",
    path: "/repair-maintenance"
  },
  {
    icon: FaIndustry,
    title: "Plant Engineering",
    description: "Customized engineering solutions tailored to your specific industrial requirements.",
    color: "#0B3B8C",
    path: "/plant-engineering"
  },
  {
    icon: FaShieldAlt,
    title: "Quality Assurance",
    description: "Strict quality standards with durable, energy-efficient systems and ISO certification.",
    color: "#FF7A00",
    path: "/quality-assurance"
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
