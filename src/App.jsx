import { useState } from "react";
import Home from "./pages/Home";

function App() {
  const [language, setLanguage] = useState("de");

  return (
    <div className="min-h-screen bg-dark text-white">
      <Home language={language} setLanguage={setLanguage} />
    </div>
  );
}

export default App;
