import { StrictMode, Component } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";

import "./index.css";
import App from "./App";

// Google Analytics 4 & Google Tag Manager Placeholders
// Replace with actual IDs when available
const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // Replace with actual GA4 Measurement ID
const GTM_CONTAINER_ID = "GTM-XXXXXXX"; // Replace with actual GTM Container ID

// Inject GTM script in head (non-blocking)
if (typeof window !== "undefined" && GTM_CONTAINER_ID !== "GTM-XXXXXXX") {
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer',GTM_CONTAINER_ID);
}

// Inject GA4 script (optional, if not using GTM for GA)
if (typeof window !== "undefined" && GA_MEASUREMENT_ID !== "G-XXXXXXXXXX") {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("React Error Boundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "40px", fontFamily: "monospace", background: "#fff" }}>
          <h1 style={{ color: "red" }}>Something went wrong</h1>
          <pre style={{ color: "#333", whiteSpace: "pre-wrap" }}>
            {this.state.error?.toString()}
            {"\n"}
            {this.state.error?.stack}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>
  </HelmetProvider>
);

// GTM noscript fallback
if (typeof document !== "undefined" && GTM_CONTAINER_ID !== "GTM-XXXXXXX") {
  const noscript = document.createElement('noscript');
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`;
  iframe.height = "0";
  iframe.width = "0";
  iframe.style.display = "none";
  iframe.style.visibility = "hidden";
  noscript.appendChild(iframe);
  document.body.insertBefore(noscript, document.body.firstChild);
}