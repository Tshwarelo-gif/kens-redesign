import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import JourneyRoute from "./components/JourneyRoute";
import Pricing from "./components/Pricing";
import ServiceAreas from "./components/ServiceAreas";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-body text-asphalt bg-concrete min-h-screen">
      <Header />
      <Hero />
      <TrustBar />
      <JourneyRoute />
      <Pricing />
      <ServiceAreas />
      <WhyUs />
      <Contact />
      <Footer />
    </div>
  );
}
