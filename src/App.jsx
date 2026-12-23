import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const About = lazy(() => import("./pages/About"));
const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Careers = lazy(() => import("./pages/Careers"));
const References = lazy(() => import("./pages/References"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  const [language, setLanguage] = useState("de");

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-white">
        <Suspense fallback={<div className="min-h-screen bg-dark" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home language={language} setLanguage={setLanguage} />} />
            <Route path="/about" element={<About language={language} setLanguage={setLanguage} />} />
            <Route path="/services" element={<Services language={language} setLanguage={setLanguage} />} />
            <Route path="/services/objektschutz" element={<ServiceDetail language={language} setLanguage={setLanguage} />} />
            <Route path="/karriere" element={<Careers language={language} setLanguage={setLanguage} />} />
            <Route path="/referenzen" element={<References language={language} setLanguage={setLanguage} />} />
            <Route path="/contact" element={<Contact language={language} setLanguage={setLanguage} />} />
            <Route path="*" element={<Home language={language} setLanguage={setLanguage} />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;
