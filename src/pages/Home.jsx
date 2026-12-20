import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import AboutSection from "../components/home/AboutSection";
import Advantages from "../components/home/Advantages";
import ConsultationCTA from "../components/home/ConsultationCTA";
import Footer from "../components/layout/Footer";

function Home({ language, setLanguage }) {
  return (
    <>
      <Header language={language} setLanguage={setLanguage} />

      <main>
        <div className="home-featured">
          <Hero language={language} />
          <Services language={language} />
        </div>
        <AboutSection language={language} />
        <Advantages language={language} />
        <ConsultationCTA language={language} />
      </main>

      <Footer language={language} />
    </>
  );
}

export default Home;
