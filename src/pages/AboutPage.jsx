import AboutComponent from "../components/About";
import SEO from "../components/SEO";
export default function About() {
  return (
    <div className="py-12 bg-white">
      <SEO />
      <AboutComponent />
    </div>
  );
}
