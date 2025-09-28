import { motion } from "framer-motion";
import HeroSection from "@/components/hero-section";
import DestinationGrid from "@/components/destination-grid";
import FeaturesSection from "@/components/features-section";

const Index = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen"
    >
      <HeroSection />
      <DestinationGrid />
      <FeaturesSection />
    </motion.div>
  );
};

export default Index;
