import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { MotionButton } from "@/components/ui/motion-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    toast({
      title: "Message Sent!",
      description: "We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      content: "New Delhi, India",
      action: null
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 8439920954",
      action: "tel:+918439920954"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "Chat with us",
      action: "https://wa.me/918439920954"
    },
    {
      icon: Mail,
      title: "Email",
      content: "divyanshgujjar45@gmail.com",
      action: "mailto:divyanshgujjar45@gmail.com"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-wanderlust-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-wanderlust-purple/5 rounded-full blur-3xl" />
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
            Get In Touch
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-card rounded-2xl p-8 border border-wanderlust-gold/10 shadow-wanderlust"
          >
            <h3 className="text-2xl font-bold text-wanderlust-gold mb-6">
              Send us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Name
                </label>
                <Input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-wanderlust-surface border-wanderlust-gold/30 focus:border-wanderlust-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-wanderlust-surface border-wanderlust-gold/30 focus:border-wanderlust-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  placeholder="Tell us about your travel plans..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="bg-wanderlust-surface border-wanderlust-gold/30 focus:border-wanderlust-gold resize-none"
                />
              </div>
              <MotionButton type="submit" variant="wanderlust" className="w-full">
                <Send className="w-4 h-4" />
                Send Message
              </MotionButton>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-gradient-card rounded-2xl p-8 border border-wanderlust-gold/10 shadow-wanderlust">
              <h3 className="text-2xl font-bold text-wanderlust-gold mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow">
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {info.title}
                      </h4>
                      {info.action ? (
                        <a
                          href={info.action}
                          target={info.action.startsWith('http') ? '_blank' : undefined}
                          rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-foreground/70 hover:text-wanderlust-gold transition-colors"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-foreground/70">{info.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Response */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-2xl p-8 border border-wanderlust-gold/20"
            >
              <h4 className="text-xl font-bold text-wanderlust-gold mb-4">
                Quick Response
              </h4>
              <p className="text-foreground/80 mb-6">
                Need immediate assistance? Reach out to us on WhatsApp for instant support.
              </p>
              <MotionButton
                variant="outline"
                className="w-full"
                onClick={() => window.open('https://wa.me/918439920954', '_blank')}
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </MotionButton>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
