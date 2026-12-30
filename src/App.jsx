import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import MaterialPage from "./pages/MaterialPage";
import TurnkeyProjectsPage from "./pages/TurnkeyProjectsPage";
import ColdStorageInstallationPage from "./pages/ColdStorageInstallationPage";
import AmcServicesPage from "./pages/AmcServicesPage";
import IndustrialRefrigerationPage from "./pages/IndustrialRefrigerationPage";
import RepairMaintenancePage from "./pages/RepairMaintenancePage";
import PlantEngineeringPage from "./pages/PlantEngineeringPage";
import QualityAssurancePage from "./pages/QualityAssurancePage";
import ContactPage from "./pages/ContactPage";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollTop from "./components/ScrollTop";

function App() {
  return (
    <Router basename="/GTP-India">
      <div className="bg-white min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/materials" element={<MaterialPage />} />
            <Route path="/turnkey-projects" element={<TurnkeyProjectsPage />} />
            <Route path="/cold-storage-installation" element={<ColdStorageInstallationPage />} />
            <Route path="/amc-services" element={<AmcServicesPage />} />
            <Route path="/industrial-refrigeration" element={<IndustrialRefrigerationPage />} />
            <Route path="/repair-maintenance" element={<RepairMaintenancePage />} />
            <Route path="/plant-engineering" element={<PlantEngineeringPage />} />
            <Route path="/quality-assurance" element={<QualityAssurancePage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollTop />
      </div>
    </Router>
  );
}

export default App;
