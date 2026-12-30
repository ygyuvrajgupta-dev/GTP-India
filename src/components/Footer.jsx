import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
  FaFacebookF, FaLinkedinIn, FaInstagram, FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Solutions", path: "/services" },
  { label: "Materials", path: "/materials" },
  { label: "Turnkey Projects", path: "/turnkey-projects" },
  { label: "Contact", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#071A52] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h2 className="text-2xl font-bold">Gopala Thermopacks</h2>
            <p className="text-white/70 mt-1 font-semibold uppercase tracking-wider text-xs">India Pvt. Ltd.</p>
            <p className="mt-6 text-gray-400 text-sm leading-relaxed max-w-sm">
              Premium manufacturer and exporter of industrial refrigeration systems and cold storage solutions since 2007.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <FaArrowRight className="text-[10px]" /> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Solutions</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Cold Storage Plants</li>
              <li>Ammonia Compressors</li>
              <li>Bitzer Compressors</li>
              <li>Industrial Cooling Towers</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <a href="tel:+917232922333" className="flex gap-3 hover:text-white transition-colors">
                <FaPhoneAlt className="mt-1 flex-shrink-0" /> +91 7232922333
              </a>
              <a href="mailto:info@gopalathermopacks.com" className="flex gap-3 hover:text-white transition-colors break-all">
                <FaEnvelope className="mt-1 flex-shrink-0" /> info@gopalathermopacks.com
              </a>
              <div className="flex gap-3">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <span>85/1-2 Block-9, Govind Nagar, Kanpur - 208006, UP, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 Gopala Thermopacks India Pvt. Ltd. All Rights Reserved.</p>
          <p>ISO 9001:2015 Certified · Est. 2007</p>
        </div>
      </div>
    </footer>
  );
}
