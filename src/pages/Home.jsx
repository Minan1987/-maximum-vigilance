import Header from "../components/layout/Header";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import Footer from "../components/layout/Footer";

function Home({ language, setLanguage }) {
  return (
    <>
      <Header language={language} setLanguage={setLanguage} />

      <main>
        <Hero language={language} />
        <Services language={language} />
      </main>

      <Footer language={language} />
    </>
  );
}

export default Home;
