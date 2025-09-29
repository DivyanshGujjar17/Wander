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
      <div className="min-h-screen bg-wanderlust-dark flex items-center justify-center">
        <div className="text-wanderlust-gold">Loading...</div>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="min-h-screen bg-wanderlust-dark flex items-center justify-center">
        <div className="text-foreground/60">Location not found</div>
      </div>
    );
  }

  const totalPrice = location.base_price * numberOfPeople;

  return (
    <div className="min-h-screen bg-wanderlust-dark">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-wanderlust-gold hover:text-wanderlust-gold/80 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Destinations
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Location Info */}
          <div>
            <div className="bg-gradient-card rounded-2xl p-8 border border-wanderlust-gold/10 shadow-wanderlust">
              <div className="flex items-center gap-2 text-wanderlust-gold/60 mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{location.destination}</span>
              </div>
              
              <h1 className="text-4xl font-bold text-wanderlust-gold mb-4">
                {location.name}
              </h1>
              
              <p className="text-foreground/80 text-lg mb-6">
                {location.description}
              </p>

              <div className="bg-wanderlust-surface/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground/80">Base Price per person</span>
                  <div className="flex items-center gap-1 text-wanderlust-gold font-bold text-xl">
                    <IndianRupee className="w-5 h-5" />
                    <span>{location.base_price.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div>
            <Card className="bg-gradient-card border-wanderlust-gold/10 p-6">
              <h2 className="text-2xl font-bold text-wanderlust-gold mb-6">
                Book Your Trip
              </h2>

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

                <div className="bg-wanderlust-surface/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground/80">Base Price</span>
                    <span className="text-foreground/80">
                      ₹{location.base_price.toLocaleString()} × {numberOfPeople}
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-bold text-lg">
                    <span className="text-wanderlust-gold">Total Amount</span>
                    <div className="flex items-center gap-1 text-wanderlust-gold">
                      <IndianRupee className="w-5 h-5" />
                      <span>{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <MotionButton
                  onClick={handleBookNow}
                  variant="wanderlust"
                  className="w-full"
                >
                  {user ? 'Book Now' : 'Login to Book'}
                </MotionButton>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LocationDetails;