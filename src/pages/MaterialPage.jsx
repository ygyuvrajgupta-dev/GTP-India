import Materials from "../components/Materials";
import SEO from "../components/SEO";
import FAQ from "../components/FAQ";

export default function MaterialPage() {
  return (
    <div className="bg-white min-h-screen">
      <SEO />
      <Materials />
      <FAQ pagePath="/materials" />
    </div>
  );
}