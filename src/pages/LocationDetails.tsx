import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Users, Calendar, ArrowLeft, IndianRupee, Hotel, Star, UtensilsCrossed } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';
import { getPlacesByLocation, Place } from '@/data/location-places';

interface Location {
  id: string;
  destination: string;
  name: string;
  description: string;
  base_price: number;
}

const LocationDetails = () => {
  const { destination, locationName } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [location, setLocation] = useState<Location | null>(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [numberOfDays, setNumberOfDays] = useState(1);
  const [selectedHotel, setSelectedHotel] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [locationDetails, setLocationDetails] = useState<string>('');
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    fetchLocation();
  }, [destination, locationName]);

  const fetchLocation = async () => {
    try {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .eq('destination', destination)
        .eq('name', locationName)
        .single();

      if (error) throw error;
      setLocation(data);
      
      // Get popular places for this location
      const locationPlaces = getPlacesByLocation(data.name);
      setPlaces(locationPlaces);
      
      // Fetch detailed AI information about this specific location
      fetchLocationDetails(data.name, data.destination);
    } catch (error) {
      console.error('Error fetching location:', error);
      toast({
        title: "Error",
        description: "Could not load location details.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchLocationDetails = async (name: string, dest: string) => {
    setLoadingDetails(true);
    try {
      const { data, error } = await supabase.functions.invoke('destination-info', {
        body: { destination: `${name}, ${dest}` }
      });
      
      if (error) throw error;
      setLocationDetails(data.info);
    } catch (error) {
      console.error('Error fetching location details:', error);
      setLocationDetails('Discover the beauty and culture of this amazing destination.');
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleBookNow = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to book your trip.",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    if (!bookingDate) {
      toast({
        title: "Date Required",
        description: "Please select a booking date.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedHotel) {
      toast({
        title: "Hotel Required",
        description: "Please select a hotel for your stay.",
        variant: "destructive",
      });
      return;
    }

    const totalPrice = location ? location.base_price * numberOfPeople * numberOfDays : 0;
    navigate('/booking', {
      state: {
        location,
        numberOfPeople,
        numberOfDays,
        selectedHotel,
        bookingDate,
        totalPrice,
      },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 text-wanderlust-gold mb-4">
            <div className="animate-spin w-8 h-8 border-3 border-wanderlust-gold border-t-transparent rounded-full"></div>
            <span className="text-xl font-semibold">Loading destination...</span>
          </div>
          <p className="text-foreground/60">Preparing your journey details</p>
        </div>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Location not found</h2>
          <MotionButton onClick={() => navigate('/')} variant="outline" className="mt-4">
            Back to Home
          </MotionButton>
        </div>
      </div>
    );
  }

  const totalPrice = location.base_price * numberOfPeople * numberOfDays;
  const hotels = places.filter(p => p.type === 'hotel');

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-wanderlust-gold hover:text-wanderlust-purple mb-8 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Destinations
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Location Info */}
          <div className="space-y-6">
            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative h-80 rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src={`https://images.unsplash.com/photo-${
                  location.destination === 'Rajasthan' && location.name === 'Jaipur' ? '1599661046289-c6f1e72e1c3e' :
                  location.destination === 'Rajasthan' && location.name === 'Udaipur' ? '1609920658906-8223bd289001' :
                  location.destination === 'Rajasthan' && location.name === 'Jodhpur' ? '1609137144316-755e91c8c1f1' :
                  location.destination === 'Kerala' && location.name === 'Kochi' ? '1593693397690-362cb9666fc2' :
                  location.destination === 'Kerala' && location.name === 'Munnar' ? '1602216056096-3b40cc0c9944' :
                  location.destination === 'Kerala' && location.name === 'Alleppey' ? '1602218452440-d6c83e15fa6f' :
                  location.destination === 'Goa' ? '1512343879784-a960bf40e7f2' :
                  location.destination === 'Himachal Pradesh' && location.name === 'Manali' ? '1626621341517-bbf3d9990a23' :
                  location.destination === 'Himachal Pradesh' && location.name === 'Shimla' ? '1606116331852-84409e84f9f6' :
                  location.destination === 'Tamil Nadu' && location.name === 'Chennai' ? '1582510003544-4d00b7f74220' :
                  location.destination === 'Tamil Nadu' && location.name === 'Madurai' ? '1567157419626-8f5f5c4d7ac4' :
                  location.destination === 'Uttarakhand' && location.name === 'Rishikesh' ? '1626621341517-bbf3d9990a23' :
                  '1524492412937-b28074a5d7da'
                }?w=800&h=600&fit=crop`}
                alt={location.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="flex items-center gap-2 text-white/90 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">{location.destination}</span>
                </div>
                <h1 className="text-4xl font-bold text-white drop-shadow-lg">
                  {location.name}
                </h1>
              </div>
            </motion.div>

            {/* Description Card */}
            <Card className="bg-white/80 backdrop-blur-sm border-wanderlust-gold/20 p-6 shadow-card">
              <h2 className="text-2xl font-bold text-foreground mb-4">About This Destination</h2>
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                {location.description}
              </p>

              {/* AI-Powered Location Details */}
              <div className="mb-6 bg-gradient-to-br from-wanderlust-gold/5 to-wanderlust-purple/5 rounded-xl p-5 border border-wanderlust-gold/20">
                <h3 className="text-lg font-bold text-wanderlust-gold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  About This Destination
                </h3>
                {loadingDetails ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-foreground/60 mb-3">
                      <div className="animate-spin w-4 h-4 border-2 border-wanderlust-gold border-t-transparent rounded-full"></div>
                      <span className="text-sm font-medium">Loading detailed information...</span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 bg-wanderlust-surface rounded shimmer"></div>
                      <div className="h-4 bg-wanderlust-surface rounded shimmer" style={{ animationDelay: '0.1s' }}></div>
                      <div className="h-4 bg-wanderlust-surface rounded shimmer w-3/4" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                    {locationDetails}
                  </div>
                )}
              </div>

              {/* Popular Places & Hotels */}
              {places.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-wanderlust-gold mb-4">Popular Places & Hotels</h3>
                  <div className="space-y-3">
                    {places.filter(p => p.type === 'attraction').slice(0, 4).map((place, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-wanderlust-gold/5 to-wanderlust-purple/5 border border-wanderlust-gold/10"
                      >
                        <MapPin className="w-4 h-4 text-wanderlust-gold mt-1 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-foreground">{place.name}</h4>
                            {place.rating && (
                              <div className="flex items-center gap-1 text-xs">
                                <Star className="w-3 h-3 fill-wanderlust-gold text-wanderlust-gold" />
                                <span className="text-foreground/70">{place.rating}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-foreground/70 mt-1">{place.description}</p>
                        </div>
                      </motion.div>
                    ))}
                    
                    <h4 className="text-md font-bold text-wanderlust-purple mt-6 mb-3 flex items-center gap-2">
                      <Hotel className="w-4 h-4" />
                      Recommended Hotels
                    </h4>
                    
                    {places.filter(p => p.type === 'hotel').slice(0, 3).map((place, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (idx + 4) * 0.1 }}
                        className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-wanderlust-purple/5 to-wanderlust-gold/5 border border-wanderlust-purple/10"
                      >
                        <Hotel className="w-4 h-4 text-wanderlust-purple mt-1 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-foreground">{place.name}</h4>
                            {place.rating && (
                              <div className="flex items-center gap-1 text-xs">
                                <Star className="w-3 h-3 fill-wanderlust-gold text-wanderlust-gold" />
                                <span className="text-foreground/70">{place.rating}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-foreground/70 mt-1">{place.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-lg p-4 border border-wanderlust-gold/20">
                  <div className="text-sm text-foreground/60 mb-1">Starting From</div>
                  <div className="flex items-center gap-1 text-wanderlust-gold font-bold text-2xl">
                    <IndianRupee className="w-6 h-6" />
                    <span>{location.base_price.toLocaleString()}</span>
                  </div>
                  <div className="text-xs text-foreground/60 mt-1">per person</div>
                </div>

                <div className="bg-gradient-to-br from-wanderlust-purple/10 to-wanderlust-gold/10 rounded-lg p-4 border border-wanderlust-purple/20">
                  <div className="text-sm text-foreground/60 mb-1">Best Time</div>
                  <div className="text-foreground font-semibold text-lg">Year Round</div>
                  <div className="text-xs text-foreground/60 mt-1">Available anytime</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Form */}
          <div>
            <Card className="bg-white/90 backdrop-blur-sm border-wanderlust-gold/20 p-8 shadow-xl sticky top-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Book Your Trip
              </h2>
              <p className="text-foreground/60 text-sm mb-6">Fill in the details to proceed with your booking</p>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="people" className="text-foreground/80">
                    Number of Travelers
                  </Label>
                  <div className="relative mt-2">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60" />
                    <Input
                      id="people"
                      type="number"
                      min="1"
                      max="20"
                      value={numberOfPeople}
                      onChange={(e) => setNumberOfPeople(parseInt(e.target.value) || 1)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="days" className="text-foreground/80">
                    Number of Days
                  </Label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60" />
                    <Input
                      id="days"
                      type="number"
                      min="1"
                      max="30"
                      value={numberOfDays}
                      onChange={(e) => setNumberOfDays(parseInt(e.target.value) || 1)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="hotel" className="text-foreground/80">
                    Select Hotel
                  </Label>
                  <div className="relative mt-2">
                    <Hotel className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60 z-10" />
                    <select
                      id="hotel"
                      value={selectedHotel}
                      onChange={(e) => setSelectedHotel(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-wanderlust-gold appearance-none"
                    >
                      <option value="">Choose a hotel</option>
                      {hotels.map((hotel) => (
                        <option key={hotel.name} value={hotel.name}>
                          {hotel.name} {hotel.rating && `(${hotel.rating}★)`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="date" className="text-foreground/80">
                    Travel Start Date
                  </Label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60" />
                    <Input
                      id="date"
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-wanderlust-gold/10 to-wanderlust-purple/10 rounded-xl p-5 border border-wanderlust-gold/20">
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-foreground/70">Base Price (per person/day)</span>
                    <span className="text-foreground font-medium">
                      ₹{location.base_price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-3 pb-3 border-b border-foreground/10 text-sm">
                    <span className="text-foreground/70">Travelers × Days</span>
                    <span className="text-foreground font-medium">
                      {numberOfPeople} × {numberOfDays}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-foreground font-semibold text-lg">Total Amount</span>
                    <div className="flex items-center gap-1 text-wanderlust-gold font-bold text-2xl">
                      <IndianRupee className="w-6 h-6" />
                      <span>{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <MotionButton
                  onClick={handleBookNow}
                  variant="wanderlust"
                  className="w-full text-lg py-6"
                >
                  {user ? 'Proceed to Payment' : 'Login to Book'}
                </MotionButton>
                
                {!user && (
                  <p className="text-center text-sm text-foreground/60 mt-3">
                    You'll be redirected to login
                  </p>
                )}
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LocationDetails;