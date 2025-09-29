import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, CreditCard, ArrowLeft, IndianRupee, Phone, Mail } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';
import { useToast } from '@/hooks/use-toast';

interface LocationState {
  location: {
    id: string;
    name: string;
    destination: string;
    base_price: number;
  };
  numberOfPeople: number;
  bookingDate: string;
  totalPrice: number;
}

interface Traveler {
  name: string;
  idNumber: string;
  idType: string;
  age: string;
}

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const bookingData = location.state as LocationState;
  
  const [travelers, setTravelers] = useState<Traveler[]>(
    Array.from({ length: bookingData?.numberOfPeople || 1 }, () => ({
      name: '',
      idNumber: '',
      idType: 'aadhar',
      age: '',
    }))
  );
  
  const [loading, setLoading] = useState(false);

  // Generate random UPI ID
  const generateUPI = () => {
    const prefix = 'wanderland';
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}${randomNum}@paytm`;
  };

  const [upiId] = useState(generateUPI());

  const handleTravelerChange = (index: number, field: keyof Traveler, value: string) => {
    const updatedTravelers = [...travelers];
    updatedTravelers[index] = { ...updatedTravelers[index], [field]: value };
    setTravelers(updatedTravelers);
  };

  const validateForm = () => {
    for (let i = 0; i < travelers.length; i++) {
      const traveler = travelers[i];
      if (!traveler.name || !traveler.idNumber || !traveler.age) {
        toast({
          title: "Incomplete Information",
          description: `Please fill all details for traveler ${i + 1}`,
          variant: "destructive",
        });
        return false;
      }
      
      if (traveler.idType === 'aadhar' && traveler.idNumber.length !== 12) {
        toast({
          title: "Invalid Aadhar",
          description: `Aadhar number must be 12 digits for traveler ${i + 1}`,
          variant: "destructive",
        });
        return false;
      }
    }
    return true;
  };

  const handleConfirmBooking = async () => {
    if (!validateForm() || !user) return;

    setLoading(true);
    try {
      // Create booking
      const { data: booking, error: bookingError } = await supabase
        .from('bookings')
        .insert([
          {
            user_id: user.id,
            location_id: bookingData.location.id,
            number_of_people: bookingData.numberOfPeople,
            total_price: bookingData.totalPrice,
            upi_id: upiId,
            booking_date: bookingData.bookingDate,
            status: 'confirmed',
          },
        ])
        .select()
        .single();

      if (bookingError) throw bookingError;

      // Create travelers
      const travelersData = travelers.map((traveler) => ({
        booking_id: booking.id,
        name: traveler.name,
        id_number: traveler.idNumber,
        id_type: traveler.idType,
        age: parseInt(traveler.age),
      }));

      const { error: travelersError } = await supabase
        .from('travelers')
        .insert(travelersData);

      if (travelersError) throw travelersError;

      toast({
        title: "Booking Confirmed!",
        description: "Your trip has been successfully booked.",
      });

      navigate('/booking-success', { 
        state: { 
          bookingId: booking.id,
          location: bookingData.location,
          travelers: travelers.length,
          totalPrice: bookingData.totalPrice,
          upiId,
        } 
      });

    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: "Booking Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData || !user) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-wanderlust-dark">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-wanderlust-gold hover:text-wanderlust-gold/80 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Traveler Details */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-wanderlust-gold/10 p-6">
              <h2 className="text-2xl font-bold text-wanderlust-gold mb-6">
                Traveler Details
              </h2>

              <div className="space-y-8">
                {travelers.map((traveler, index) => (
                  <div key={index} className="border-b border-wanderlust-gold/10 pb-6 last:border-b-0">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Traveler {index + 1}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor={`name-${index}`}>Full Name</Label>
                        <div className="relative mt-2">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-foreground/60" />
                          <Input
                            id={`name-${index}`}
                            value={traveler.name}
                            onChange={(e) => handleTravelerChange(index, 'name', e.target.value)}
                            placeholder="Enter full name"
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor={`age-${index}`}>Age</Label>
                        <Input
                          id={`age-${index}`}
                          type="number"
                          value={traveler.age}
                          onChange={(e) => handleTravelerChange(index, 'age', e.target.value)}
                          placeholder="Enter age"
                          min="1"
                          max="120"
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor={`idType-${index}`}>ID Type</Label>
                        <Select
                          value={traveler.idType}
                          onValueChange={(value) => handleTravelerChange(index, 'idType', value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="aadhar">Aadhar Card</SelectItem>
                            <SelectItem value="passport">Passport</SelectItem>
                            <SelectItem value="driving_license">Driving License</SelectItem>
                            <SelectItem value="voter_id">Voter ID</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor={`idNumber-${index}`}>ID Number</Label>
                        <Input
                          id={`idNumber-${index}`}
                          value={traveler.idNumber}
                          onChange={(e) => handleTravelerChange(index, 'idNumber', e.target.value)}
                          placeholder={
                            traveler.idType === 'aadhar' 
                              ? 'Enter 12-digit Aadhar number'
                              : 'Enter ID number'
                          }
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Booking Summary & Payment */}
          <div>
            <Card className="bg-gradient-card border-wanderlust-gold/10 p-6 mb-6">
              <h3 className="text-xl font-bold text-wanderlust-gold mb-4">
                Booking Summary
              </h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground/80">Destination</span>
                  <span className="text-foreground">{bookingData.location.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/80">Location</span>
                  <span className="text-foreground">{bookingData.location.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/80">Date</span>
                  <span className="text-foreground">{bookingData.bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/80">Travelers</span>
                  <span className="text-foreground">{bookingData.numberOfPeople}</span>
                </div>
                <hr className="border-wanderlust-gold/20" />
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-wanderlust-gold">Total</span>
                  <div className="flex items-center gap-1 text-wanderlust-gold">
                    <IndianRupee className="w-4 h-4" />
                    <span>{bookingData.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-card border-wanderlust-gold/10 p-6">
              <h3 className="text-xl font-bold text-wanderlust-gold mb-4">
                Payment Details
              </h3>
              
              <div className="space-y-4">
                <div className="bg-wanderlust-surface/50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard className="w-4 h-4 text-wanderlust-gold" />
                    <span className="text-sm font-semibold">UPI Payment</span>
                  </div>
                  <p className="text-xs text-foreground/60 mb-2">Pay using UPI ID:</p>
                  <p className="font-mono text-wanderlust-gold text-sm bg-wanderlust-dark rounded px-2 py-1">
                    {upiId}
                  </p>
                </div>

                <div className="bg-wanderlust-surface/50 rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-wanderlust-gold" />
                      <span>+918439920954</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-wanderlust-gold" />
                      <span>divyanshgujjar45@gmail.com</span>
                    </div>
                  </div>
                </div>

                <MotionButton
                  onClick={handleConfirmBooking}
                  variant="wanderlust"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Confirm Booking'}
                </MotionButton>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Booking;