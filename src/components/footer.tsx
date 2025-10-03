import { motion } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Compass,
  Heart,
  MessageCircle
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const footerSections = [
    {
      title: "Explore",
      links: [
        { name: "Popular Destinations", href: "#destinations" },
        { name: "Adventure Tours", href: "#features" },
        { name: "Cultural Experiences", href: "#features" },
        { name: "Spiritual Journeys", href: "#destinations" },
        { name: "Wildlife Safaris", href: "#destinations" },
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Trip Planning", href: "#features" },
        { name: "Expert Guides", href: "#features" },
        { name: "Travel Insurance", href: "#features" },
        { name: "Group Bookings", href: "#contact" },
        { name: "Custom Packages", href: "#contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Help Center", href: "#contact" },
        { name: "Travel Tips", href: "#about" },
        { name: "Safety Guidelines", href: "#about" },
        { name: "Cancellation Policy", href: "#contact" },
        { name: "Contact Us", href: "#contact" },
      ],
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" },
  ];

  return (
    <footer className="bg-gradient-to-br from-wanderlust-surface to-white border-t border-wanderlust-gold/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center shadow-lg">
                  <Compass className="w-7 h-7 text-white" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-wanderlust-gold to-wanderlust-purple bg-clip-text text-transparent">
                  Wanderland
                </span>
              </div>
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                Discover the incredible beauty and rich heritage of India with expert guidance, 
                safety assurance, and unforgettable experiences tailored just for you.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-wanderlust-gold" />
                  <span className="text-foreground/80">New Delhi, India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-wanderlust-gold" />
                  <a href="tel:+918439920954" className="text-foreground/80 hover:text-wanderlust-gold transition-colors">
                    +91 8439920954
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-wanderlust-gold" />
                  <a 
                    href="https://wa.me/918439920954" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-wanderlust-gold transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-wanderlust-gold" />
                  <a href="mailto:divyanshgujjar45@gmail.com" className="text-foreground/80 hover:text-wanderlust-gold transition-colors">
                    divyanshgujjar45@gmail.com
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h3 className="text-xl font-bold text-wanderlust-gold mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="text-foreground/80 hover:text-wanderlust-gold transition-colors duration-300 hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-wanderlust-gold/20 shadow-lg"
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-wanderlust-gold mb-2">
              Stay Updated
            </h3>
            <p className="text-foreground/80">
              Get the latest travel tips, destination guides, and exclusive offers
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-wanderlust-surface border border-wanderlust-gold/30 rounded-lg focus:border-wanderlust-gold focus:outline-none text-foreground placeholder:text-foreground/60"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-accent text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Subscribe
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-wanderlust-gold/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 text-foreground/60"
            >
              <span>© {currentYear} Wanderland. Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>in India</span>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-4"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-10 h-10 bg-wanderlust-surface rounded-lg flex items-center justify-center text-foreground/60 hover:text-wanderlust-gold hover:bg-wanderlust-gold/20 transition-all duration-300 shadow-sm"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-6 text-sm text-foreground/60"
            >
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')} className="hover:text-wanderlust-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')} className="hover:text-wanderlust-gold transition-colors">
                Terms of Service
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;