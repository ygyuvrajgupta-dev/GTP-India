import ContactComponent from "../components/Contact";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";
export default function ContactPage() {
  return (
    <div className="py-12 bg-white">
      <SEO />
      <ContactComponent />
      <FAQ pagePath="/contact" />
    </div>
  );
}
