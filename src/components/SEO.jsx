import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import {
  siteConfig,
  getPageMetadata,
  generateOrganizationSchema,
  generateLocalBusinessSchema,
  generateWebSiteSchema,
  generateBreadcrumbSchema,
  generateServiceSchema,
  generateProductSchema,
  generateContactPageSchema
} from "../utils/seoConfig";

// Breadcrumb definitions for each route
const breadcrumbMap = {
  "/": [{ name: "Home", path: "/" }],
  "/about": [{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }],
  "/services": [{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }],
  "/materials": [{ name: "Home", path: "/" }, { name: "Materials & Components", path: "/materials" }],
  "/turnkey-projects": [{ name: "Home", path: "/" }, { name: "Turnkey Projects", path: "/turnkey-projects" }],
  "/cold-storage-installation": [{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }, { name: "Cold Storage Installation", path: "/cold-storage-installation" }],
  "/amc-services": [{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }, { name: "AMC Services", path: "/amc-services" }],
  "/industrial-refrigeration": [{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }, { name: "Industrial Refrigeration", path: "/industrial-refrigeration" }],
  "/repair-maintenance": [{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }, { name: "Repair & Maintenance", path: "/repair-maintenance" }],
  "/plant-engineering": [{ name: "Home", path: "/" }, { name: "Solutions", path: "/services" }, { name: "Plant Engineering", path: "/plant-engineering" }],
  "/quality-assurance": [{ name: "Home", path: "/" }, { name: "Quality Assurance", path: "/quality-assurance" }],
  "/contact": [{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }]
};

// Service definitions for schema
const serviceDefinitions = {
  "/cold-storage-installation": {
    name: "Cold Storage Installation",
    description: "Complete design, supply, installation, and commissioning of cold storage plants for vegetables, fruits, seeds, dairy, pharmaceuticals, and frozen food storage across India.",
    serviceType: "Cold Storage Construction & Installation"
  },
  "/amc-services": {
    name: "AMC Services - Annual Maintenance Contracts",
    description: "Comprehensive preventive maintenance contracts for cold storage and industrial refrigeration plants including compressor servicing, electrical panel checks, insulation audits, and 24/7 breakdown support.",
    serviceType: "Industrial Maintenance Services"
  },
  "/industrial-refrigeration": {
    name: "Industrial Refrigeration Systems",
    description: "Advanced refrigeration systems for food processing, dairy, and pharmaceutical industries. Ammonia compressors, evaporative condensers, cooling towers, and refrigerant handling components.",
    serviceType: "Industrial Refrigeration Engineering"
  },
  "/repair-maintenance": {
    name: "Repair & Maintenance Services",
    description: "Expert repair and maintenance for industrial refrigeration plants and cold storage facilities including compressor overhaul, condenser repair, electrical troubleshooting, and insulation repair.",
    serviceType: "Industrial Equipment Repair"
  },
  "/plant-engineering": {
    name: "Plant Engineering Services",
    description: "Custom plant engineering solutions for cold storage and industrial refrigeration including refrigeration plant design, electrical control panel engineering, and thermal insulation systems.",
    serviceType: "Industrial Plant Engineering"
  },
  "/quality-assurance": {
    name: "Quality Assurance & Testing",
    description: "ISO 9001:2015 certified quality assurance for industrial refrigeration and cold storage systems with multi-stage testing, R&D-led improvement, and engineering validation.",
    serviceType: "Quality Management Services"
  }
};

const productDefinitions = {
  "/materials": [
    {
      name: "PUF/PIR Insulated Panels",
      description: "Factory-finished polyurethane and polyisocyanurate sandwich panels with metal facings for cold storage walls, clean rooms, and ripening chambers.",
      category: "Building Insulation",
      offers: { name: "PUF/PIR Panels", description: "Fire-retardant, high R-value, cam-lock joint system, hygienic facings" }
    },
    {
      name: "EPS / Thermocol Sheets",
      description: "High-density expanded polystyrene sheets for superior thermal insulation in cold storage walls, floors, ceilings, and pipe insulation.",
      category: "Thermal Insulation",
      offers: { name: "EPS Thermocol Sheets", description: "Low thermal conductivity, moisture resistant, lightweight, custom sizing" }
    },
    {
      name: "Insulated Pipe Sections",
      description: "Pre-fabricated insulated pipe sections for ammonia and refrigerant piping with pre-fitted vapor barrier and quick-fit joints.",
      category: "Piping & Components",
      offers: { name: "Insulated Pipe Sections", description: "Ammonia compatible, factory quality controlled, pre-fitted vapor barrier" }
    },
    {
      name: "Cold Storage Doors",
      description: "Heavy-duty insulated hinged and sliding doors with heated frames, panic release mechanism, and stainless steel hardware.",
      category: "Doors & Access",
      offers: { name: "Cold Storage Doors", description: "Heated frame & gasket, panic release, view window options, SS hardware" }
    },
    {
      name: "Evaporative Condensers",
      description: "Energy-efficient evaporative condensers with axial/centrifugal fans for ammonia and halocarbon refrigeration systems.",
      category: "Heat Rejection Equipment",
      offers: { name: "Evaporative Condensers", description: "Low power consumption, corrosion-resistant coils, auto water treatment" }
    },
    {
      name: "Cooling Towers",
      description: "Induced and forced draft cooling towers in FRP and steel construction for process cooling and condenser water applications.",
      category: "Heat Rejection Equipment",
      offers: { name: "Cooling Towers", description: "FRP corrosion-proof body, high-efficiency fills, drift eliminators, modular design" }
    },
    {
      name: "Electric Control Panels",
      description: "Custom PLC-based control panels for complete refrigeration plant automation with SCADA/BMS integration capability.",
      category: "Electrical & Automation",
      offers: { name: "Electric Control Panels", description: "PLC+HMI, VFD for compressors, energy monitoring, SCADA/BMS ready" }
    },
    {
      name: "Compressor Units",
      description: "Ammonia and halocarbon compressor packages with open-type and semi-hermetic options, complete with oil management and safety systems.",
      category: "Compressors",
      offers: { name: "Compressor Units", description: "Oil separator & cooler, capacity control, safety shutdowns, vibration isolation" }
    }
  ]
};

export default function SEO({
  customTitle,
  customDescription,
  customCanonical,
  customOgImage,
  customStructuredData,
  customBreadcrumbs
}) {
  const location = useLocation();
  const pathname = location.pathname;
  const pageMeta = getPageMetadata(pathname);

  // Merge page metadata with custom overrides
  const title = customTitle || pageMeta.title;
  const description = customDescription || pageMeta.description;
  const canonical = customCanonical || pageMeta.canonical;
  const ogImage = customOgImage || pageMeta.ogImage || siteConfig.logo;
  const ogType = pageMeta.ogType || "website";
  const keywords = pageMeta.keywords || siteConfig.keywords;

  // Build breadcrumbs
  const breadcrumbs = customBreadcrumbs || breadcrumbMap[pathname] || breadcrumbMap["/"];

  // Generate structured data
  const structuredData = [];

  // Always include Organization and WebSite schema on all pages
  structuredData.push(generateOrganizationSchema());
  structuredData.push(generateWebSiteSchema());

  // LocalBusiness on homepage and contact
  if (pathname === "/" || pathname === "/contact") {
    structuredData.push(generateLocalBusinessSchema());
  }

  // BreadcrumbList on all pages except home
  if (pathname !== "/") {
    structuredData.push(generateBreadcrumbSchema(breadcrumbs));
  }

  // Service schema on service pages
  if (serviceDefinitions[pathname]) {
    structuredData.push(generateServiceSchema(serviceDefinitions[pathname]));
  }

  // Product schema on materials page
  if (pathname === "/materials" && productDefinitions["/materials"]) {
    productDefinitions["/materials"].forEach(product => {
      structuredData.push(generateProductSchema(product));
    });
  }

  // ContactPage schema on contact page
  if (pathname === "/contact") {
    structuredData.push(generateContactPageSchema());
  }

  // Allow custom structured data to be added
  if (customStructuredData) {
    if (Array.isArray(customStructuredData)) {
      structuredData.push(...customStructuredData);
    } else {
      structuredData.push(customStructuredData);
    }
  }

  // Build meta tags
  const metaTags = [
    { name: "description", content: description },
    { name: "keywords", content: keywords.join(", ") },
    { name: "author", content: siteConfig.author },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: canonical },
    { property: "og:site_name", content: siteConfig.name },
    { property: "og:image", content: `${siteConfig.url}${ogImage}` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: `${siteConfig.url}${ogImage}` },
    { name: "twitter:site", content: siteConfig.twitterHandle }
  ];

  // Add custom meta tags
  if (customTitle) metaTags.push({ property: "og:title", content: customTitle });
  if (customDescription) metaTags.push({ property: "og:description", content: customDescription });

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="author" content={siteConfig.author} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:image" content={`${siteConfig.url}${ogImage}`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteConfig.url}${ogImage}`} />
      <meta name="twitter:site" content={siteConfig.twitterHandle} />

      {/* Structured Data */}
      {structuredData.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema, null, 2) }}
        />
      ))}
    </Helmet>
  );
}