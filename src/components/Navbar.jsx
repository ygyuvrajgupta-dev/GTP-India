import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Solutions", path: "/services" },
    { label: "Industrial Products", path: "/materials" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-[88px] flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}Logo_gtp.png`}
            alt="Gopala Thermopacks"
            className="h-[3.2rem] w-[3.2rem] object-contain"
          />
          <div>
            <h1 className="text-lg font-bold text-[#071A52] leading-tight">
              Gopala Thermopacks
            </h1>
            <p className="text-[#0B3B8C] text-[10px] tracking-widest uppercase font-medium">
              India Pvt. Ltd.
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`text-sm font-semibold transition-colors ${
                location.pathname === link.path
                  ? "text-[#0B3B8C] border-b-2 border-[#0B3B8C] pb-1"
                  : "text-gray-600 hover:text-[#0B3B8C]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate("/contact")}
            className="px-5 py-2.5 text-sm font-semibold text-[#071A52] bg-slate-100 rounded-lg hover:bg-slate-200 transition-all"
          >
            Request a proposal
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B3B8C] rounded-lg shadow-md hover:bg-[#082f5c] transition-all"
          >
            Talk to an engineer →
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-[#071A52]"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border-b border-gray-100 md:hidden px-6 py-6 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setOpen(false)}
                className="block text-lg font-semibold text-[#071A52]"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <button
                onClick={() => { setOpen(false); navigate("/contact"); }}
                className="w-full py-3 bg-slate-100 text-[#071A52] rounded-lg font-semibold text-center"
              >
                Request a proposal
              </button>
              <button
                onClick={() => { setOpen(false); navigate("/contact"); }}
                className="w-full py-3 bg-[#0B3B8C] text-white rounded-lg font-semibold text-center"
              >
                Talk to an engineer
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
