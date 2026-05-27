import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Portfolio from "./components/Portfolio/Portfolio";
import CTA from "./components/CTA/CTA";
import Reviews from "./components/Reviews/Reviews";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <CTA />
      <Reviews />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;