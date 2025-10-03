import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, ArrowLeft, IndianRupee, Shield, CheckCircle } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/auth-context';

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  handler: (response: any) => void;
  prefill: {
    name: string;
    email: string;
  };
  theme: {
    color: string;
  };
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface PaymentState {
  location: {
    id: string;
    name: string;
    destination: string;
    base_price: number;
  };
  numberOfPeople: number;
  numberOfDays: number;
  selectedHotel: string;
  bookingDate: string;
  totalPrice: number;
  travelers: Array<{
    name: string;
    idNumber: string;
    idType: string;
    age: string;
  }>;
}

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const paymentData = location.state as PaymentState;

  useEffect(() => {
    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const generateUPI = () => {
    const prefix = 'wanderland';
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}${randomNum}@paytm`;
  };

  const handlePayment = async () => {
    if (!scriptLoaded || !user || !paymentData) {
      toast({
        title: "Error",
        description: "Payment system not ready. Please try again.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const options: RazorpayOptions = {
        key: 'rzp_test_sqBFHNe9D0eN9A',
        amount: paymentData.totalPrice * 100, // Amount in paise
        currency: 'INR',
        name: 'WanderLand Tours',
        description: `Booking for ${paymentData.location.name}`,
        handler: async function (response: any) {
          // Payment successful
          const upiId = generateUPI();
          
          // Create booking in database
          const { data: booking, error: bookingError } = await supabase
            .from('bookings')
            .insert([
              {
                user_id: user.id,
                location_id: paymentData.location.id,
                number_of_people: paymentData.numberOfPeople,
                total_price: paymentData.totalPrice,
                upi_id: upiId,
                booking_date: paymentData.bookingDate,
                status: 'confirmed',
              },
            ])
            .select()
            .single();

          if (bookingError) throw bookingError;

          // Create travelers
          const travelersData = paymentData.travelers.map((traveler) => ({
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
            title: "Payment Successful!",
            description: "Your booking has been confirmed.",
          });

          navigate('/booking-success', { 
            state: { 
              bookingId: booking.id,
              location: paymentData.location,
              travelers: paymentData.travelers.length,
              totalPrice: paymentData.totalPrice,
              upiId,
              paymentId: response.razorpay_payment_id,
            } 
          });
        },
        prefill: {
          name: user.user_metadata?.full_name || '',
          email: user.email || '',
        },
        theme: {
          color: '#D4AF37',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', function (response: any) {
        toast({
          title: "Payment Failed",
          description: response.error.description,
          variant: "destructive",
        });
        setLoading(false);
      });
      razorpay.open();
      setLoading(false);
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  if (!paymentData || !user) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-wanderlust-gold hover:text-wanderlust-gold/80 mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white/90 backdrop-blur-sm border-wanderlust-gold/20 p-8 shadow-xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-wanderlust-gold/10 mb-4">
                <CreditCard className="w-8 h-8 text-wanderlust-gold" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Secure Payment
              </h2>
              <p className="text-foreground/60">Complete your booking payment</p>
            </div>

            {/* Booking Summary */}
            <div className="bg-gradient-to-br from-wanderlust-gold/5 to-wanderlust-purple/5 rounded-xl p-6 mb-6 border border-wanderlust-gold/20">
              <h3 className="font-bold text-lg text-wanderlust-gold mb-4">Booking Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground/70">Destination</span>
                  <span className="text-foreground font-medium">{paymentData.location.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Location</span>
                  <span className="text-foreground font-medium">{paymentData.location.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Hotel</span>
                  <span className="text-foreground font-medium">{paymentData.selectedHotel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Date</span>
                  <span className="text-foreground font-medium">{paymentData.bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Travelers</span>
                  <span className="text-foreground font-medium">{paymentData.numberOfPeople}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/70">Days</span>
                  <span className="text-foreground font-medium">{paymentData.numberOfDays}</span>
                </div>
                <hr className="border-wanderlust-gold/20 my-3" />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-wanderlust-gold">Total Amount</span>
                  <div className="flex items-center gap-1 text-wanderlust-gold">
                    <IndianRupee className="w-5 h-5" />
                    <span>{paymentData.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Info */}
            <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 border border-green-200 mb-6">
              <Shield className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-green-900 mb-1">Secure Payment</p>
                <p className="text-green-700">Your payment information is encrypted and secure. Powered by Razorpay.</p>
              </div>
            </div>

            {/* Payment Features */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Instant Confirmation</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>100% Secure</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Multiple Payment Options</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/70">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Easy Refunds</span>
              </div>
            </div>

            {/* Payment Button */}
            <MotionButton
              onClick={handlePayment}
              variant="wanderlust"
              className="w-full text-lg py-6"
              disabled={loading || !scriptLoaded}
            >
              {loading ? 'Processing...' : 'Pay Now with Razorpay'}
            </MotionButton>

            <p className="text-center text-xs text-foreground/60 mt-4">
              By proceeding, you agree to our terms and conditions
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;
