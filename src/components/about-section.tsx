import { motion } from "framer-motion";
import { Users, Award, Globe, TrendingUp } from "lucide-react";

const AboutSection = () => {
  const stats = [
    { icon: Users, number: "10,000+", label: "Happy Travelers" },
    { icon: Award, number: "500+", label: "Destinations Covered" },
    { icon: Globe, number: "50+", label: "States & UTs" },
    { icon: TrendingUp, number: "4.9/5", label: "Customer Rating" },
  ];

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-wanderlust-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-wanderlust-gold/5 rounded-full blur-3xl" />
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
            About Wanderland
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Born from a passion for India's incredible diversity, Wanderland is your gateway to 
            authentic experiences across the subcontinent. We believe every journey should be 
            transformative, safe, and deeply connected to local culture.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-wanderlust-gold mb-6">
              Our Story
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              Founded by passionate travelers who fell in love with India's magic, 
              Wanderland emerged from countless journeys across diverse landscapes, 
              from the snow-capped Himalayas to tropical beaches of the South.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              We realized that while India offers unparalleled beauty and culture, 
              travelers often miss authentic experiences due to language barriers, 
              safety concerns, or simply not knowing where to find hidden gems.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Today, we bridge this gap by connecting travelers with local experts, 
              ensuring every journey is not just a trip, but a transformation that 
              leaves lasting memories and deep cultural connections.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-card rounded-2xl p-8 border border-wanderlust-gold/10 shadow-wanderlust"
          >
            <h3 className="text-3xl font-bold text-wanderlust-gold mb-6">
              Our Mission
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-wanderlust-gold rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-foreground/80">
                  Make authentic Indian travel experiences accessible to everyone
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-wanderlust-gold rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-foreground/80">
                  Ensure traveler safety through verified guides and real-time updates
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-wanderlust-gold rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-foreground/80">
                  Support local communities by promoting responsible tourism
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-2 h-2 bg-wanderlust-gold rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-foreground/80">
                  Create memories that last a lifetime through cultural immersion
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center bg-gradient-card rounded-xl p-6 border border-wanderlust-gold/10 shadow-wanderlust"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow"
              >
                <stat.icon className="w-8 h-8 text-wanderlust-dark" />
              </motion.div>
              <div className="text-3xl font-bold text-wanderlust-gold mb-2">
                {stat.number}
              </div>
              <div className="text-foreground/70 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold text-wanderlust-gold mb-8">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Authenticity",
                description: "Every experience we curate connects you with the real India, its people, traditions, and stories.",
              },
              {
                title: "Safety First",
                description: "Your wellbeing is our priority. We ensure safe travels through verified partners and real-time monitoring.",
              },
              {
                title: "Cultural Respect",
                description: "We promote responsible tourism that respects local customs and supports community development.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gradient-card rounded-xl p-6 border border-wanderlust-gold/10"
              >
                <h4 className="text-xl font-bold text-wanderlust-gold mb-3">
                  {value.title}
                </h4>
                <p className="text-foreground/80 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;