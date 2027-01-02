import { motion } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useState } from "react";

const faqData = {
  "/cold-storage-installation": [
    {
      q: "What types of cold storage plants do you install?",
      a: "We install all types of cold storage plants including vegetable cold storage (+1°C to +10°C), fruit cold storage (+0°C to +13°C), seed storage (+5°C to +15°C), dairy & frozen storage (-18°C to +4°C), pharmaceutical cold storage (+2°C to +8°C), controlled atmosphere (CA) storage, and fruit ripening chambers."
    },
    {
      q: "What is the typical timeline for a cold storage installation project?",
      a: "Project timelines vary based on capacity and complexity. A standard 5000 MT cold storage plant typically takes 3-4 months from design to commissioning. Smaller installations (1000-2000 MT) can be completed in 6-8 weeks. We provide detailed project schedules during the quotation phase."
    },
    {
      q: "Do you provide turnkey cold storage solutions including civil work?",
      a: "Yes, we provide complete turnkey solutions including civil & structural coordination, thermal insulation & enclosure setup, refrigeration plant & piping, electrical control & integration, testing & commissioning, and ongoing AMC support. We coordinate with civil contractors for foundation and shed work."
    },
    {
      q: "What insulation materials do you use for cold storage?",
      a: "We use high-density EPS/Thermocol sheets, PUF/PIR insulated panels with metal facings, insulated pipe sections, and specialized cold storage doors. All materials are sourced from verified suppliers and meet industry thermal performance standards."
    },
    {
      q: "Which compressor brands do you work with?",
      a: "We work with leading brands including Ammonia compressors, High-Speed compressors, Bitzer, ELGI, Hermetic, and Water-Cooled systems. We select compressors based on your specific cooling load, energy efficiency targets, and budget."
    },
    {
      q: "Do you offer maintenance contracts after installation?",
      a: "Yes, we offer flexible AMC (Annual Maintenance Contract) options including Preventive/Non-Comprehensive AMC, Comprehensive AMC with parts coverage, and One-Time Servicing & Plant Health Audit. Our AMC services cover compressors, condensers, electrical panels, insulation audits, and 24/7 breakdown support."
    }
  ],
  "/amc-services": [
    {
      q: "What does a typical AMC for cold storage cover?",
      a: "Our AMC covers refrigeration machinery & compressors (ammonia, Bitzer, ELGI, hermetic), air cooling units & heat exchange equipment, electrical & control panel servicing, thermal insulation & enclosure audits, desiccant & air-handling maintenance, and fault diagnostics & breakdown support."
    },
    {
      q: "What is the difference between Preventive and Comprehensive AMC?",
      a: "Preventive/Non-Comprehensive AMC includes scheduled visits, inspections, cleaning, calibration, and technical support with spare parts billed separately. Comprehensive AMC includes all preventive services plus breakdown visits and agreed replacement components for complete peace of mind."
    },
    {
      q: "How often do you perform preventive maintenance visits?",
      a: "Preventive maintenance visits are typically scheduled quarterly (4 visits per year) for most facilities. High-capacity or critical plants may receive monthly visits. The frequency is customized based on plant size, operating hours, and equipment age."
    },
    {
      q: "Do you provide emergency breakdown support?",
      a: "Yes, we provide rapid breakdown troubleshooting and repair services to minimize downtime. Our service engineers are available for emergency calls across India. Comprehensive AMC customers receive priority emergency response."
    },
    {
      q: "Can you service cold storage plants installed by other companies?",
      a: "Yes, we can service and maintain cold storage plants installed by other contractors. Our engineers are experienced with all major compressor brands, refrigeration systems, and control panels. We first conduct a plant health audit to assess the current condition."
    },
    {
      q: "What industries do you serve with AMC services?",
      a: "We service food & vegetable cold storage plants, controlled atmosphere (CA) cold storage, meat & frozen food storage, fruit ripening chambers, and commercial & industrial refrigeration plants across food processing, dairy, pharmaceutical, and agricultural sectors."
    }
  ],
  "/industrial-refrigeration": [
    {
      q: "What types of industrial refrigeration systems do you design?",
      a: "We design ammonia-based central refrigeration plants, halocarbon (Freon) systems, cascade refrigeration systems, and brine chilling systems for food processing, dairy, pharmaceutical, chemical, and cold storage industries."
    },
    {
      q: "Do you manufacture your own compressors?",
      a: "We supply and integrate compressors from leading global brands including Bitzer, ELGI, and other OEMs. We also provide complete compressor packages with oil management, capacity control, and safety systems assembled in-house."
    },
    {
      q: "What is the advantage of ammonia vs. Freon refrigeration?",
      a: "Ammonia (NH3) offers higher energy efficiency, zero ozone depletion, and zero global warming potential, making it ideal for large industrial plants. Freon (HFC/HCFC) systems are better suited for smaller installations and where ammonia safety regulations are restrictive. We help you choose based on capacity, location, and regulations."
    },
    {
      q: "Can you upgrade existing refrigeration plants for energy efficiency?",
      a: "Yes, we specialize in plant retrofits and energy efficiency upgrades including VFD installation on compressors, evaporative condenser upgrades, heat recovery systems, control panel modernization, and insulation improvements. Typical energy savings range from 15-30%."
    }
  ],
  "/repair-maintenance": [
    {
      q: "What types of compressor repairs do you handle?",
      a: "We handle overhauls and repairs for ammonia compressors, high-speed compressors, Bitzer, ELGI, hermetic, and water-cooled compressors. Services include valve replacement, gasket/seal replacement, oil checks, alignment, pressure testing, and leak diagnostics."
    },
    {
      q: "How quickly can you respond to a breakdown emergency?",
      a: "We provide rapid response for breakdown emergencies. Our service engineers are based in Kanpur, Maharajpur, and Pune, with field support across India. Emergency response time depends on location but we prioritize critical cold storage breakdowns to prevent inventory loss."
    },
    {
      q: "Do you repair electrical control panels?",
      a: "Yes, we troubleshoot and repair AMF panels, APFC panels, MCC panels, distribution panels, pump control panels, and meter panel boards. Services include terminal tightening, thermal checks, breaker replacement, load balancing, and safety cutout recalibration."
    },
    {
      q: "Can you repair cold storage insulation and doors?",
      a: "Yes, we repair EPS/Thermocol wall/ceiling/roof insulation, replace worn door seals/gaskets/hardware, re-insulate chilled water and refrigeration pipelines, and fix thermal bridging issues that cause ice buildup and energy loss."
    }
  ],
  "/plant-engineering": [
    {
      q: "What does your plant engineering service include?",
      a: "Our plant engineering covers refrigeration plant design & layout, heat-load calculations, equipment sizing (compressors, condensers, cooling towers, evaporators), electrical & control panel engineering, thermal insulation design, piping design, and project execution management."
    },
    {
      q: "Do you provide civil and structural design?",
      a: "We coordinate closely with civil/structural engineers for foundation design, industrial shed specifications, and building envelope requirements. While we don't provide civil design directly, we specify all thermal and structural requirements for the refrigeration plant integration."
    },
    {
      q: "What electrical panels do you manufacture?",
      a: "We manufacture AMF panels, APFC panels, MCC panels, electric control panels, distribution panels, pump control panels, and meter panel boards. All panels are custom-designed for your specific plant requirements with PLC/HMI integration and SCADA/BMS readiness."
    },
    {
      q: "Can you design for specific temperature requirements?",
      a: "Yes, we design plants for any temperature range from +15°C (comfort cooling) to -40°C (blast freezing). We have experience with multi-temperature facilities, controlled atmosphere storage, and specialized process cooling applications."
    }
  ],
  "/quality-assurance": [
    {
      q: "What quality certifications does Gopala Thermopacks hold?",
      a: "We are certified for ISO 9001:2015 (Quality Management System) and ISO 14001:2015 (Environment Management System). Our manufacturing processes, testing procedures, and documentation comply with these international standards."
    },
    {
      q: "How do you ensure material quality?",
      a: "We source raw materials only from verified and reputed vendors with batch-level inspection. Our 6-point quality policy covers vendor selection, process supervision, technology upgrades, skilled workforce, engineering quality checks, and rapid complaint resolution."
    },
    {
      q: "What testing do you perform before dispatch?",
      a: "Every product undergoes final qualification including insulation density testing, thermal resistance verification, dimensional accuracy checks, electrical load safety testing, pressure testing for piping components, and functional testing for control panels and compressor packages."
    },
    {
      q: "Do you provide quality documentation for projects?",
      a: "Yes, we provide comprehensive quality documentation including material test certificates, inspection reports, welding/procedure qualifications (for pressure vessels), electrical test certificates, insulation test reports, and commissioning documentation for turnkey projects."
    }
  ],
  "/turnkey-projects": [
    {
      q: "What does a turnkey cold storage project include?",
      a: "Our turnkey execution covers 7 phases: 1) Assessment & Engineering Design, 2) Civil & Structural Coordination, 3) Thermal Insulation & Enclosure Setup, 4) Refrigeration Plant & Piping, 5) Electrical Control & Integration, 6) Testing, Commissioning & Handover, 7) AMC & Technical Support. Single-point accountability eliminates coordination gaps."
    },
    {
      q: "What types of facilities can you build turnkey?",
      a: "We build food & vegetable cold storage plants, controlled atmosphere (CA) cold storage, meat & frozen food storage facilities, fruit ripening chambers, and commercial & industrial refrigeration plants. Capacities range from 500 MT to 10,000+ MT."
    },
    {
      q: "How long does a turnkey project take?",
      a: "A typical 5000 MT cold storage turnkey project takes 4-6 months from design to commissioning. Timeline depends on capacity, site conditions, civil work coordination, and regulatory approvals. We provide detailed project schedules with milestone tracking."
    },
    {
      q: "Do you handle government approvals and subsidies?",
      a: "We assist clients with technical documentation for government cold storage subsidy schemes (NHB, NHM, MIDH, state horticulture missions). While we don't file applications directly, we provide all required technical drawings, specifications, and certifications."
    }
  ],
  "/materials": [
    {
      q: "What is the difference between PUF and PIR panels?",
      a: "PUF (Polyurethane Foam) and PIR (Polyisocyanurate) are both rigid foam insulation cores. PIR offers better fire resistance, higher temperature stability, and slightly better thermal performance at the same thickness. PUF is more cost-effective for standard cold storage. We recommend based on fire safety requirements and budget."
    },
    {
      q: "What thickness of EPS/Thermocol sheets do you offer?",
      a: "We offer EPS sheets in thicknesses from 50mm to 300mm in standard densities (12-24 kg/m³) and custom densities up to 32 kg/m³. Thickness selection depends on target temperature, ambient conditions, and energy efficiency goals."
    },
    {
      q: "Are your insulated pipe sections compatible with ammonia?",
      a: "Yes, our pre-fabricated insulated pipe sections are specifically designed for ammonia refrigerant piping with compatible vapor barriers and quick-fit joints. They eliminate field insulation work and ensure consistent vapor barrier integrity for ammonia systems."
    },
    {
      q: "Do you supply cold storage doors with heated frames?",
      a: "Yes, we supply heavy-duty insulated hinged and sliding doors with heated frames and gaskets, panic release mechanisms, view window options, and stainless steel hardware. Designed for high-cycle operation in sub-zero environments down to -40°C."
    }
  ],
  "/contact": [
    {
      q: "How quickly will I receive a quote after submitting an enquiry?",
      a: "We respond to all enquiries within 24 hours with a preliminary assessment. Detailed quotations with technical specifications and pricing are typically provided within 2-3 business days after understanding your requirements."
    },
    {
      q: "What information do you need for a cold storage quotation?",
      a: "For an accurate quote, we need: 1) Storage capacity (MT or cubic meters), 2) Product types (vegetables, fruits, dairy, pharma, etc.), 3) Required temperature range, 4) Site location, 5) Power availability, 6) Civil work status (new construction or existing building), 7) Timeline requirements."
    },
    {
      q: "Do you provide site visits before quoting?",
      a: "Yes, we offer free site visits by our engineering team for project assessment in major industrial areas. For remote locations, we can conduct virtual site surveys via video call. Site visits help us provide accurate designs and quotations."
    },
    {
      q: "What is your service coverage area?",
      a: "We serve clients across India with offices in Kanpur (Corporate HQ), Maharajpur (Manufacturing Facility), and Pune (Branch Office). Our field engineers provide installation, commissioning, and AMC services nationwide including Uttar Pradesh, Maharashtra, Delhi NCR, Gujarat, Rajasthan, and other states."
    }
  ]
};

export default function FAQ({ pagePath }) {
  const faqs = faqData[pagePath] || [];
  const [openIndex, setOpenIndex] = useState(null);

  if (faqs.length === 0) return null;

  return (
    <section className="py-20 bg-[#f8fafc]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#071A52] mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600">Common questions about our services, materials, and processes.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <div
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex items-center justify-between p-6 cursor-pointer">
                  <h3 className="text-lg font-semibold text-[#071A52] pr-4">
                    {faq.q}
                  </h3>
                  {openIndex === index ? (
                    <FaChevronUp className="text-[#FF7A00] text-xl flex-shrink-0" />
                  ) : (
                    <FaChevronDown className="text-gray-400 text-xl flex-shrink-0" />
                  )}
                </div>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: openIndex === index ? "auto" : 0, opacity: openIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 border-t border-slate-100">
                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}