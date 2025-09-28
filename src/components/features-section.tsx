import { motion } from "framer-motion";
import { Users, Shield, MapPin, Star, CreditCard, UserCheck } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Curated Destinations",
    description: "Handpicked locations with detailed insights about weather, safety, and best times to visit.",
  },
  {
    icon: Users,
    title: "Expert Guides",
    description: "Connect with local guides who know the hidden gems and cultural secrets of each destination.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Real-time safety updates and comprehensive travel insurance for peace of mind.",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description: "Transparent pricing for accommodations, food, and activities with secure payment options.",
  },
  {
    icon: UserCheck,
    title: "Identity Verification",
    description: "Secure booking process with Aadhar verification for authentic and safe travel experiences.",
  },
  {
    icon: Star,
    title: "Premium Experience",
    description: "Luxury amenities and exclusive experiences tailored to your preferences and budget.",
  },
];

const FeaturesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="features" className="py-20 px-6 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-wanderlust-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-wanderlust-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-wanderlust-gold to-wanderlust-purple bg-clip-text text-transparent">
            Why Choose Wanderland?
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            We combine cutting-edge technology with local expertise to create 
            unforgettable travel experiences that are safe, authentic, and magical.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-card rounded-2xl p-8 border border-wanderlust-gold/10 shadow-wanderlust group"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mb-6 shadow-glow"
              >
                <feature.icon className="w-8 h-8 text-wanderlust-dark" />
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold text-wanderlust-gold mb-4 group-hover:text-wanderlust-purple transition-colors">
                {feature.title}
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="w-full h-1 bg-gradient-accent rounded-full" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: "500+", label: "Destinations" },
            { number: "10K+", label: "Happy Travelers" },
            { number: "1000+", label: "Expert Guides" },
            { number: "4.9", label: "Average Rating" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-wanderlust-gold mb-2">
                {stat.number}
              </div>
              <div className="text-foreground/70 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;