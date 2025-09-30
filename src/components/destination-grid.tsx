import { motion } from "framer-motion";
import { MapPin, Thermometer, Shield, Star, Search } from "lucide-react";
import { MotionButton } from "@/components/ui/motion-button";
import { Input } from "@/components/ui/input";
import WeatherWidget from "@/components/weather-widget";
import destinationsImage from "@/assets/destinations-collage.jpg";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const destinations = [
  {
    id: 1,
    name: "Rajasthan",
    description: "Land of Kings and Majestic Palaces",
    temperature: "28°C",
    safety: "Very Safe",
    rating: 4.8,
    highlights: ["Jaipur", "Udaipur", "Jodhpur"],
  },
  {
    id: 2,
    name: "Kerala",
    description: "God's Own Country",
    temperature: "26°C",
    safety: "Safe",
    rating: 4.9,
    highlights: ["Backwaters", "Munnar", "Kochi"],
  },
  {
    id: 3,
    name: "Himachal Pradesh",
    description: "Land of Snow Mountains",
    temperature: "15°C",
    safety: "Very Safe",
    rating: 4.7,
    highlights: ["Shimla", "Manali", "Dharamshala"],
  },
  {
    id: 4,
    name: "Goa",
    description: "Tropical Paradise",
    temperature: "30°C",
    safety: "Safe",
    rating: 4.6,
    highlights: ["Beaches", "Churches", "Nightlife"],
  },
  {
    id: 5,
    name: "Tamil Nadu",
    description: "Temple Trail Heritage",
    temperature: "32°C",
    safety: "Safe",
    rating: 4.5,
    highlights: ["Chennai", "Madurai", "Ooty"],
  },
  {
    id: 6,
    name: "Uttarakhand",
    description: "Spiritual & Adventure Hub",
    temperature: "18°C",
    safety: "Very Safe",
    rating: 4.8,
    highlights: ["Rishikesh", "Nainital", "Haridwar"],
  },
];

const DestinationGrid = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [locations, setLocations] = useState<any[]>([]);
  const [destinationInfo, setDestinationInfo] = useState<{ [key: string]: string }>({});
  const [loadingInfo, setLoadingInfo] = useState<string | null>(null);
  const navigate = useNavigate();

  // Filter destinations based on search query
  const filteredDestinations = destinations.filter(destination =>
    destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    destination.highlights.some(highlight => 
      highlight.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .order('destination', { ascending: true });
      
      if (error) throw error;
      setLocations(data || []);
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  const getLocationsByDestination = (destination: string) => {
    return locations.filter(location => location.destination === destination);
  };

  const handleDestinationClick = async (destinationName: string) => {
    const isOpening = selectedDestination !== destinationName;
    setSelectedDestination(isOpening ? destinationName : null);
    
    // Fetch AI-powered destination info if opening and not already loaded
    if (isOpening && !destinationInfo[destinationName]) {
      setLoadingInfo(destinationName);
      try {
        const { data, error } = await supabase.functions.invoke('destination-info', {
          body: { destination: destinationName }
        });
        
        if (error) throw error;
        setDestinationInfo(prev => ({ ...prev, [destinationName]: data.info }));
      } catch (error) {
        console.error('Error fetching destination info:', error);
        setDestinationInfo(prev => ({ 
          ...prev, 
          [destinationName]: 'Unable to load destination information at this time.' 
        }));
      } finally {
        setLoadingInfo(null);
      }
    }
  };

  const handleLocationClick = (destination: string, locationName: string) => {
    navigate(`/location/${encodeURIComponent(destination)}/${encodeURIComponent(locationName)}`);
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with Search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-wanderlust-gold to-wanderlust-purple bg-clip-text text-transparent">
            Choose Your Destination
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto mb-8">
            Explore the incredible diversity of India. Each destination offers unique experiences, 
            culture, and adventures waiting to be discovered.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-foreground/60" />
            <Input
              type="text"
              placeholder="Search destinations, places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-4 py-3 w-full bg-wanderlust-surface/50 border-wanderlust-gold/20 focus:border-wanderlust-gold/40 text-foreground placeholder:text-foreground/60 text-center"
            />
          </div>

          {searchQuery && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-foreground/60"
            >
              Showing {filteredDestinations.length} results for "{searchQuery}"
            </motion.p>
          )}
        </motion.div>

        {/* Destinations Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredDestinations.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-16"
            >
              <div className="max-w-md mx-auto">
                <Search className="w-16 h-16 mx-auto mb-4 text-foreground/30" />
                <h3 className="text-2xl font-bold text-foreground mb-2">No Results Found</h3>
                <p className="text-foreground/60 text-lg mb-6">
                  No destinations found matching "{searchQuery}"
                </p>
                <MotionButton 
                  variant="outline" 
                  onClick={() => setSearchQuery("")}
                >
                  Clear Search
                </MotionButton>
              </div>
            </motion.div>
          ) : (
            filteredDestinations.map((destination) => (
            <motion.div
              key={destination.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-wanderlust-gold/20 shadow-lg hover:shadow-xl group cursor-pointer transition-all"
              onClick={() => handleDestinationClick(destination.name)}
            >
              {/* AI Info & Weather Widget for Selected Destination */}
              {selectedDestination === destination.name && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 space-y-3"
                >
                  {/* AI-Powered Destination Info */}
                  <div className="bg-gradient-to-br from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-xl p-4 border border-wanderlust-gold/20">
                    {loadingInfo === destination.name ? (
                      <div className="flex items-center gap-2 text-sm text-foreground/60">
                        <div className="animate-spin w-4 h-4 border-2 border-wanderlust-gold border-t-transparent rounded-full"></div>
                        <span>Loading destination insights...</span>
                      </div>
                    ) : (
                      <div className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                        {destinationInfo[destination.name] || 'Loading...'}
                      </div>
                    )}
                  </div>
                  
                  <WeatherWidget city={destination.name} />
                </motion.div>
              )}
              {/* Destination Image */}
              <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-2xl">
                <img 
                  src={`https://images.unsplash.com/photo-${
                    destination.name === 'Rajasthan' ? '1599661046289-c6f1e72e1c3e' :
                    destination.name === 'Kerala' ? '1602218452440-d6c83e15fa6f' :
                    destination.name === 'Himachal Pradesh' ? '1626621341517-bbf3d9990a23' :
                    destination.name === 'Goa' ? '1512343879784-a960bf40e7f2' :
                    destination.name === 'Tamil Nadu' ? '1582510003544-4d00b7f74220' :
                    destination.name === 'Uttarakhand' ? '1506905925346-21bda4d32df4' :
                    '1524492412937-b28074a5d7da'
                  }?w=600&h=400&fit=crop`}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white drop-shadow-lg mb-1">
                        {destination.name}
                      </h3>
                      <p className="text-white/90 text-sm">{destination.description}</p>
                    </div>
                    <div className="flex items-center gap-1 text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-semibold">{destination.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Cards */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between bg-gradient-to-r from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-lg p-3 border border-wanderlust-gold/20">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-wanderlust-gold" />
                    <span className="text-sm font-medium text-foreground">Temperature</span>
                  </div>
                  <span className="text-sm font-bold text-wanderlust-gold">
                    {destination.temperature}
                  </span>
                </div>

                <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-foreground">Safety</span>
                  </div>
                  <span className="text-sm font-bold text-green-600">
                    {destination.safety}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-2">Popular Places:</h4>
                <div className="flex flex-wrap gap-2">
                  {destination.highlights.map((highlight, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gradient-to-r from-wanderlust-gold/20 to-wanderlust-purple/20 text-foreground font-medium px-3 py-1 rounded-full border border-wanderlust-gold/30"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Available Locations List */}
              {selectedDestination === destination.name && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 space-y-2"
                >
                  <h4 className="text-sm font-semibold text-wanderlust-gold mb-2">Available Visits:</h4>
                  {getLocationsByDestination(destination.name).length === 0 ? (
                    <p className="text-sm text-foreground/60 text-center py-4">No locations available currently</p>
                  ) : (
                    getLocationsByDestination(destination.name).map((location) => (
                    <motion.button
                      key={location.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLocationClick(destination.name, location.name);
                      }}
                      className="w-full text-left bg-gradient-to-r from-wanderlust-surface to-white hover:from-wanderlust-gold/10 hover:to-wanderlust-purple/10 rounded-lg p-3 transition-all border border-transparent hover:border-wanderlust-gold/30"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-wanderlust-gold">{location.name}</h4>
                          <p className="text-sm text-foreground/60">{location.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-wanderlust-gold font-semibold">
                            <span>₹{location.base_price.toLocaleString()}</span>
                          </div>
                          <p className="text-xs text-foreground/60">per person</p>
                        </div>
                      </div>
                    </motion.button>
                    ))
                  )}
                </motion.div>
              )}

              {/* CTA Button */}
              <MotionButton
                variant="explore"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDestinationClick(destination.name);
                }}
              >
                <MapPin className="w-4 h-4" />
                {selectedDestination === destination.name ? 'Hide Details' : `Explore ${destination.name}`}
              </MotionButton>
            </motion.div>
          ))
          )}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-foreground/80 mb-6">
            Ready to start your adventure? Let's plan your perfect trip!
          </p>
          <MotionButton 
            variant="wanderlust" 
            size="xl"
            onClick={() => {
              const firstDestination = filteredDestinations[0];
              if (firstDestination) {
                document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Plan My Journey
          </MotionButton>
        </motion.div>
      </div>
    </section>
  );
};

export default DestinationGrid;