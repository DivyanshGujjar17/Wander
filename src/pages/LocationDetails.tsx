import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Users, Calendar, ArrowLeft, IndianRupee } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';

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
  const [bookingDate, setBookingDate] = useState('');
  const [loading, setLoading] = useState(true);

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

    const totalPrice = location ? location.base_price * numberOfPeople : 0;
    navigate('/booking', {
      state: {
        location,
        numberOfPeople,
        bookingDate,
        totalPrice,
      },
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center gap-2 text-wanderlust-gold">
          <div className="animate-spin w-6 h-6 border-2 border-wanderlust-gold border-t-transparent rounded-full"></div>
          <span>Loading...</span>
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

  const totalPrice = location.base_price * numberOfPeople;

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
                src={`https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop`}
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
                    Number of People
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
                  <Label htmlFor="date" className="text-foreground/80">
                    Booking Date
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
                  <div className="flex items-center justify-between mb-3 pb-3 border-b border-foreground/10">
                    <span className="text-foreground/70">Base Price</span>
                    <span className="text-foreground font-medium">
                      ₹{location.base_price.toLocaleString()} × {numberOfPeople}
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