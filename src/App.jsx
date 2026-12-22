import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Careers from "./pages/Careers";
import References from "./pages/References";
import Contact from "./pages/Contact";

function App() {
  const [language, setLanguage] = useState("de");

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-white">
        <Routes>
          <Route path="/" element={<Home language={language} setLanguage={setLanguage} />} />
          <Route path="/about" element={<About language={language} setLanguage={setLanguage} />} />
          <Route path="/services" element={<Services language={language} setLanguage={setLanguage} />} />
          <Route path="/karriere" element={<Careers language={language} setLanguage={setLanguage} />} />
          <Route path="/referenzen" element={<References language={language} setLanguage={setLanguage} />} />
          <Route path="/contact" element={<Contact language={language} setLanguage={setLanguage} />} />
          <Route path="*" element={<Home language={language} setLanguage={setLanguage} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
