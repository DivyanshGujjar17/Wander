import { motion } from "framer-motion";
import Header from "@/components/header";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import DestinationGrid from "@/components/destination-grid";
import FeaturesSection from "@/components/features-section";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";

const Index = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen"
    >
      <Header />
      <main>
        <div id="home">
          <HeroSection />
        </div>
        <div id="destinations">
          <DestinationGrid />
        </div>
        <FeaturesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </motion.div>
  );
};

export default Index;
