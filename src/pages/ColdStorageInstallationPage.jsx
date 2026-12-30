import { motion } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const coldStorageImages = [
  { name: "Vegetables", file: "vegetables.png", desc: "Temperature-controlled potato & vegetable storage" },
  { name: "Fruits", file: "fruits.png", desc: "CA storage and fruit ripening chambers" },
  { name: "Seeds", file: "seeds.png", desc: "Low-humidity seed preservation units" },
  { name: "Pulses & Grains", file: "pulses.png", desc: "Pest-free cool storage for grains & spices" },
  { name: "Dry Fruits & Nuts", file: "nuts.png", desc: "Controlled dry environment for nuts" },
  { name: "Frozen Foods & Dairy", file: "frozen food.png", desc: "-18°C deep freeze & dairy chill rooms" },
  { name: "Flowers & Horticulture", file: "flowers.png", desc: "High humidity floral preservation" },
  { name: "Industrial & Pharma", file: "industrial.png", desc: "Pharma & industrial cold rooms" },
];

export default function ColdStorageInstallationPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-[#071A52] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={`${import.meta.env.BASE_URL}web_info_images/cold_storage/industrial.png`}
            alt="Industrial Cold Storage"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Engineered Cold Storage Solutions <br /> Built for Efficiency, Freshness & Longevity.</h1>
            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              Preserving agricultural produce and perishables requires precision-engineered temperature control, airtight thermal insulation, and dependable refrigeration machinery. At Gopala Thermopacks India Pvt. Ltd., we provide end-to-end Cold Storage Installation Services—from initial layout design and insulation to refrigeration plant setup, electrical control integration, and Annual Maintenance Contracts (AMC).
            </p>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-4">Cold Storage Applications & Facilities</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Visual overview of our specialized temperature-controlled storage solutions across different product categories.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coldStorageImages.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img
                    src={`${import.meta.env.BASE_URL}web_info_images/cold_storage/${img.file}`}
                    alt={img.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#071A52] text-lg mb-1">{img.name}</h3>
                  <p className="text-gray-500 text-xs">{img.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#071A52] mb-12">Our Cold Storage Installation Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-700">
            <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-[#0B3B8C] text-lg mb-4">Thermal Insulation & Enclosure</h3>
              <p className="text-sm leading-relaxed">High-density EPS / Thermocol sheets, pipe sections, insulated walls, roofs, partitions, and cold-storage doors engineered to minimize heat ingress and lower electricity costs.</p>
            </div>
            <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-[#0B3B8C] text-lg mb-4">Refrigeration Machinery & Systems</h3>
              <p className="text-sm leading-relaxed">Supply and installation of industrial compressors (ammonia, high-speed, Bitzer, ELGI, hermetic, and water-cooled), air cooling units, liquid ammonia pumps, ammonia receivers, condensing units, and cooling towers.</p>
            </div>
            <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-[#0B3B8C] text-lg mb-4">Electrical & Control Panels</h3>
              <p className="text-sm leading-relaxed">Custom-built AMF, APFC, MCC, distribution, pump control, and meter panel boards for safe, automated plant operation.</p>
            </div>
            <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-[#0B3B8C] text-lg mb-4">Commissioning & AMC Support</h3>
              <p className="text-sm leading-relaxed">Full pressure/temperature testing, handover, and ongoing preventive maintenance through dedicated Cold Storage Plant AMC Services.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Commodity Table */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
          <h2 className="text-3xl font-bold text-[#071A52] mb-12">Crops, Produce & Commodities We Serve</h2>
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead className="bg-[#071A52] text-white">
              <tr>
                <th className="p-4 border">Category</th>
                <th className="p-4 border">Key Commodities</th>
                <th className="p-4 border">Typical Storage Conditions</th>
              </tr>
            </thead>
            <tbody className="bg-white text-gray-700">
              <tr><td className="p-4 border font-bold">Vegetables</td><td className="p-4 border">Potatoes, Onions, Garlic, Green Peas, Tomatoes, Leafy Greens</td><td className="p-4 border">+1°C to +10°C</td></tr>
              <tr><td className="p-4 border font-bold">Fruits</td><td className="p-4 border">Apples, Grapes, Mangoes, Bananas, Oranges, Pomegranates</td><td className="p-4 border">+0°C to +13°C</td></tr>
              <tr><td className="p-4 border font-bold">Seeds</td><td className="p-4 border">Hybrid Vegetable Seeds, Paddy, Wheat, Cotton Seeds</td><td className="p-4 border">+5°C to +15°C</td></tr>
              <tr><td className="p-4 border font-bold">Pulses & Grains</td><td className="p-4 border">Chana, Moong, Urad, Rice, Wheat, Spices</td><td className="p-4 border">+10°C to +20°C</td></tr>
              <tr><td className="p-4 border font-bold">Dairy & Frozen</td><td className="p-4 border">Milk, Butter, Cheese, Paneer, Meat, Seafood</td><td className="p-4 border">-18°C to +4°C</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#071A52] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Planning a Cold Storage Installation?</h2>
          <p className="text-gray-300 mb-10 text-lg">
            Share your site details, required capacity, and target temperature range—our engineering team will recommend the right solution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/contact")}
              className="bg-[#0B3B8C] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#0d47ad] transition-all"
            >
              Request a Consultation
            </button>
            <a
              href="tel:+919838700617"
              className="bg-[#FF7A00] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-3"
            >
              <FaPhoneAlt /> Call +91 9838700617
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
