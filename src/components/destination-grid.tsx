import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Thermometer, Shield, Star, Search, X, Sparkles, Check } from "lucide-react";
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
    places: ["Hawa Mahal", "Amber Fort", "City Palace Jaipur", "Lake Pichola", "Mehrangarh Fort", "Jaisalmer Fort", "Umaid Bhawan Palace"],
  },
  {
    id: 2,
    name: "Kerala",
    description: "God's Own Country",
    temperature: "26°C",
    safety: "Safe",
    rating: 4.9,
    highlights: ["Backwaters", "Munnar", "Kochi"],
    places: ["Alleppey Houseboat", "Munnar Hill Station", "Fort Kochi", "Periyar Wildlife Sanctuary", "Varkala Beach", "Wayanad", "Athirapally Falls"],
  },
  {
    id: 3,
    name: "Himachal Pradesh",
    description: "Land of Snow Mountains",
    temperature: "15°C",
    safety: "Very Safe",
    rating: 4.7,
    highlights: ["Shimla", "Manali", "Dharamshala"],
    places: ["Shimla Ridge", "Rohtang Pass", "Kullu Valley", "McLeod Ganj", "Kasol", "Dalhousie", "Kufri"],
  },
  {
    id: 4,
    name: "Goa",
    description: "Tropical Paradise",
    temperature: "30°C",
    safety: "Safe",
    rating: 4.6,
    highlights: ["Beaches", "Churches", "Nightlife"],
    places: ["Calangute Beach", "Fort Aguada", "Basilica of Bom Jesus", "Palolem Beach", "Chapora Fort", "Anjuna Beach", "Spice Plantations"],
  },
  {
    id: 5,
    name: "Tamil Nadu",
    description: "Temple Trail Heritage",
    temperature: "32°C",
    safety: "Safe",
    rating: 4.5,
    highlights: ["Chennai", "Madurai", "Ooty"],
    places: ["Madurai Meenakshi Temple", "Mahabalipuram", "Ooty Botanical Gardens", "Kanyakumari", "Thanjavur Brihadeeswarar Temple", "Kodaikanal", "Marina Beach"],
  },
  {
    id: 6,
    name: "Uttarakhand",
    description: "Spiritual & Adventure Hub",
    temperature: "18°C",
    safety: "Very Safe",
    rating: 4.8,
    highlights: ["Rishikesh", "Nainital", "Haridwar"],
    places: ["Rishikesh Lakshman Jhula", "Haridwar Har Ki Pauri", "Mussoorie", "Jim Corbett National Park", "Auli", "Kedarnath Temple", "Badrinath Temple"],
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
    <>
      {/* Full Screen Overlay for Selected Destination */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto"
            onClick={() => setSelectedDestination(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="min-h-screen flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-wanderlust-gold hover:text-white transition-all shadow-lg"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Destination Image Header */}
                <div className="relative h-72 overflow-hidden rounded-t-3xl">
                  <img 
                    src={`https://images.unsplash.com/photo-${
                      selectedDestination === 'Rajasthan' ? '1599661046289-c6f1e72e1c3e' :
                      selectedDestination === 'Kerala' ? '1602218452440-d6c83e15fa6f' :
                      selectedDestination === 'Himachal Pradesh' ? '1626621341517-bbf3d9990a23' :
                      selectedDestination === 'Goa' ? '1512343879784-a960bf40e7f2' :
                      selectedDestination === 'Tamil Nadu' ? '1582510003544-4d00b7f74220' :
                      selectedDestination === 'Uttarakhand' ? '1506905925346-21bda4d32df4' :
                      '1524492412937-b28074a5d7da'
                    }?w=1200&h=600&fit=crop`}
                    alt={selectedDestination}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
                      {selectedDestination}
                    </h2>
                    <p className="text-xl text-white/90">
                      {destinations.find(d => d.name === selectedDestination)?.description}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-8">
                  {/* AI Info & Weather */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* AI-Powered Destination Info */}
                    <div className="bg-gradient-to-br from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-xl p-6 border border-wanderlust-gold/20">
                      <h3 className="text-xl font-bold text-wanderlust-gold mb-4">About this Destination</h3>
                      {loadingInfo === selectedDestination ? (
                        <div className="flex items-center gap-2 text-foreground/60">
                          <div className="animate-spin w-5 h-5 border-2 border-wanderlust-gold border-t-transparent rounded-full"></div>
                          <span>Loading insights...</span>
                        </div>
                      ) : (
                        <div className="text-foreground/80 leading-relaxed whitespace-pre-line">
                          {destinationInfo[selectedDestination] || 'Loading...'}
                        </div>
                      )}
                    </div>
                    
                    {/* Weather Widget */}
                    <div>
                      <WeatherWidget city={selectedDestination} />
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-xl p-4 border border-wanderlust-gold/20">
                      <div className="flex items-center gap-3">
                        <Thermometer className="w-6 h-6 text-wanderlust-gold" />
                        <div>
                          <div className="text-sm text-foreground/60">Temperature</div>
                          <div className="text-xl font-bold text-wanderlust-gold">
                            {destinations.find(d => d.name === selectedDestination)?.temperature}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                      <div className="flex items-center gap-3">
                        <Shield className="w-6 h-6 text-green-600" />
                        <div>
                          <div className="text-sm text-foreground/60">Safety</div>
                          <div className="text-xl font-bold text-green-600">
                            {destinations.find(d => d.name === selectedDestination)?.safety}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Places to Visit */}
                  {destinations.find(d => d.name === selectedDestination)?.places && (
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-wanderlust-gold flex items-center gap-2">
                        <Sparkles className="w-6 h-6" />
                        Places to Visit
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {destinations.find(d => d.name === selectedDestination)?.places.map((place, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-2 p-3 rounded-xl bg-gradient-to-br from-wanderlust-gold/5 to-wanderlust-purple/5 border border-wanderlust-gold/20 hover:border-wanderlust-gold/40 transition-all"
                          >
                            <Check className="w-4 h-4 text-wanderlust-gold flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-foreground/80 font-medium">{place}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Available Locations */}
                  <div>
                    <h3 className="text-2xl font-bold text-wanderlust-gold mb-4">Available Visits</h3>
                    {getLocationsByDestination(selectedDestination).length === 0 ? (
                      <p className="text-foreground/60 text-center py-8 bg-wanderlust-surface rounded-xl">
                        No locations available currently
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {getLocationsByDestination(selectedDestination).map((location) => (
                          <motion.button
                            key={location.id}
                            onClick={() => {
                              handleLocationClick(selectedDestination, location.name);
                            }}
                            className="text-left bg-gradient-to-r from-wanderlust-surface to-white hover:from-wanderlust-gold/10 hover:to-wanderlust-purple/10 rounded-xl p-4 transition-all border border-wanderlust-gold/20 hover:border-wanderlust-gold/40 shadow-sm hover:shadow-md"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-bold text-lg text-wanderlust-gold">{location.name}</h4>
                                <p className="text-sm text-foreground/70 mt-1">{location.description}</p>
                              </div>
                              <div className="text-right ml-4">
                                <div className="text-lg font-bold text-wanderlust-gold">
                                  ₹{location.base_price.toLocaleString()}
                                </div>
                                <p className="text-xs text-foreground/60">per person</p>
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
    </>
  );
};

export default DestinationGrid;