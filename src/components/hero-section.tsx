import { motion } from "framer-motion";
import { MapPin, Compass, Star } from "lucide-react";
import { MotionButton } from "@/components/ui/motion-button";
import heroImage from "@/assets/hero-rammandir.jpg";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Ram Mandir Ayodhya - Beautiful destinations across India" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/50 to-transparent backdrop-blur-[2px]" />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 right-20 text-wanderlust-gold"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Compass className="w-8 h-8 opacity-60" />
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-16 text-wanderlust-gold"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      >
        <MapPin className="w-6 h-6 opacity-40" />
      </motion.div>

      <motion.div
        className="absolute top-40 left-32 text-wanderlust-gold"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      >
        <Star className="w-5 h-5 opacity-50" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-wanderlust-gold via-wanderlust-purple to-wanderlust-gold bg-clip-text text-transparent drop-shadow-lg">
            Wanderland
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="text-xl md:text-2xl text-foreground mb-8 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-sm">
            Discover the magic of India. From ancient temples to pristine beaches, 
            let us guide you through an unforgettable journey.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <MotionButton variant="wanderlust" size="xl">
            <a href="#destinations">Start Your Journey</a>
          </MotionButton>
          <MotionButton variant="explore" size="xl">
            <a href="#destinations">Explore Destinations</a>
          </MotionButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex justify-center items-center gap-8 text-sm text-foreground/70"
        >
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-wanderlust-gold fill-current" />
            <span>Curated Experiences</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-wanderlust-gold" />
            <span>Expert Guides</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-wanderlust-gold" />
            <span>Safe Travel</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-wanderlust-gold/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-wanderlust-gold rounded-full mt-2"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;