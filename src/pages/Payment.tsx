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
    // Check if Razorpay script is already loaded
    if (window.Razorpay) {
      setScriptLoaded(true);
      return;
    }

    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      console.log('Razorpay script loaded successfully');
      setScriptLoaded(true);
    };
    script.onerror = () => {
      console.error('Failed to load Razorpay script');
      toast({
        title: "Error",
        description: "Failed to load payment system. Please refresh the page.",
        variant: "destructive",
      });
    };
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [toast]);

  const generateUPI = () => {
    const prefix = 'wanderland';
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}${randomNum}@paytm`;
  };

  const handlePayment = async () => {
    if (!scriptLoaded) {
      toast({
        title: "Error",
        description: "Payment system is loading. Please wait...",
        variant: "destructive",
      });
      return;
    }

    if (!user || !paymentData) {
      toast({
        title: "Error",
        description: "Missing user or payment information.",
        variant: "destructive",
      });
      return;
    }

    if (!window.Razorpay) {
      console.error('Razorpay not loaded');
      toast({
        title: "Error",
        description: "Payment gateway not available. Please refresh the page.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      console.log('Initializing Razorpay payment with amount:', paymentData.totalPrice);

      // Create order via Supabase Edge Function (secure, uses secret on server)
      const { data: order, error: orderError } = await supabase.functions.invoke('create-razorpay-order', {
        body: {
          amount: paymentData.totalPrice * 100, // paise
          currency: 'INR',
          receipt: `wl_${Date.now()}_${user.id}`,
        },
      });

      if (orderError) throw orderError;
      if (!order?.id) throw new Error('Failed to create payment order');

      const options: RazorpayOptions = {
        key: 'rzp_test_sqBFHNe9D0eN9A', // Test Key (public)
        amount: order.amount,
        currency: order.currency,
        name: 'WanderLand Tours',
        description: `Booking for ${paymentData.location.name}`,
        order_id: order.id,
        handler: async function (response: any) {
          console.log('Payment successful:', response);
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
            title: 'Payment Successful!',
            description: 'Your booking has been confirmed.',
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

      console.log('Creating Razorpay instance...');
      const razorpay = new window.Razorpay(options);
      
      razorpay.on('payment.failed', function (response: any) {
        console.error('Payment failed:', response);
        toast({
          title: 'Payment Failed',
          description: response.error.description || 'Payment was unsuccessful.',
          variant: 'destructive',
        });
        setLoading(false);
      });

      console.log('Opening Razorpay checkout with order:', order.id);
      razorpay.open();
      setLoading(false);
    } catch (error: any) {
      console.error('Payment error:', error);
      toast({
        title: 'Payment Error',
        description: error?.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  if (!paymentData || !user) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-soft relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-wanderlust-purple/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-wanderlust-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-wanderlust-blue/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="max-w-3xl mx-auto px-6 py-12 relative z-10">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-wanderlust-purple hover:text-wanderlust-gold mb-8 font-semibold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Booking
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white/95 backdrop-blur-xl border-none shadow-premium overflow-hidden">
            {/* Header with gradient */}
            <div className="bg-gradient-premium p-8 text-white text-center relative">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
              <div className="relative z-10">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-4 shadow-glow"
                >
                  <CreditCard className="w-10 h-10" />
                </motion.div>
                <h2 className="text-4xl font-bold mb-2">
                  Secure Payment
                </h2>
                <p className="text-white/90 text-lg">Complete your dream journey booking</p>
              </div>
            </div>

            <div className="p-8">
              {/* Booking Summary */}
              <div className="bg-gradient-vibrant rounded-2xl p-[2px] mb-6 shadow-vibrant">
                <div className="bg-white rounded-2xl p-6">
                  <h3 className="font-bold text-xl bg-gradient-vibrant bg-clip-text text-transparent mb-4 flex items-center gap-2">
                    <span>Booking Summary</span>
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-foreground/10">
                      <span className="text-foreground/70 font-medium">Destination</span>
                      <span className="text-foreground font-bold">{paymentData.location.destination}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-foreground/10">
                      <span className="text-foreground/70 font-medium">Location</span>
                      <span className="text-foreground font-bold">{paymentData.location.name}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-foreground/10">
                      <span className="text-foreground/70 font-medium">Hotel</span>
                      <span className="text-foreground font-bold">{paymentData.selectedHotel}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-foreground/10">
                      <span className="text-foreground/70 font-medium">Travel Date</span>
                      <span className="text-foreground font-bold">{paymentData.bookingDate}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-foreground/10">
                      <span className="text-foreground/70 font-medium">Travelers</span>
                      <span className="text-foreground font-bold">{paymentData.numberOfPeople} People</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-foreground/10">
                      <span className="text-foreground/70 font-medium">Duration</span>
                      <span className="text-foreground font-bold">{paymentData.numberOfDays} Days</span>
                    </div>
                    
                    {/* Total Amount - Highlighted */}
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", duration: 0.5 }}
                      className="bg-gradient-premium rounded-xl p-4 mt-4"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-white text-lg font-bold">Total Amount</span>
                        <div className="flex items-center gap-1 text-white text-2xl font-bold">
                          <IndianRupee className="w-6 h-6" />
                          <span>{paymentData.totalPrice.toLocaleString()}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-3 p-5 rounded-xl bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-wanderlust-emerald/20 mb-6 shadow-sm"
              >
                <Shield className="w-6 h-6 text-wanderlust-emerald mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-bold text-wanderlust-emerald mb-1 text-base">🔒 Bank-Level Security</p>
                  <p className="text-emerald-700 text-sm">Your payment is protected with 256-bit SSL encryption. Powered by Razorpay - India's most trusted payment gateway.</p>
                </div>
              </motion.div>

              {/* Payment Features */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { icon: CheckCircle, text: "Instant Confirmation", color: "text-wanderlust-emerald" },
                  { icon: Shield, text: "100% Secure", color: "text-wanderlust-blue" },
                  { icon: CheckCircle, text: "Multiple Payment Options", color: "text-wanderlust-purple" },
                  { icon: CheckCircle, text: "Easy Refunds", color: "text-wanderlust-coral" },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-center gap-2 text-sm bg-gradient-soft rounded-lg p-3 border border-foreground/5"
                  >
                    <feature.icon className={`w-5 h-5 ${feature.color}`} />
                    <span className="font-medium text-foreground/80">{feature.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Payment Button */}
              <MotionButton
                onClick={handlePayment}
                className="w-full text-lg py-7 bg-gradient-premium hover:shadow-premium transition-all duration-300 font-bold text-white border-none relative overflow-hidden group"
                disabled={loading || !scriptLoaded}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  {loading ? 'Processing Payment...' : `Pay ₹${paymentData.totalPrice.toLocaleString()} Now`}
                </span>
                <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </MotionButton>

              <p className="text-center text-sm text-foreground/60 mt-4 flex items-center justify-center gap-1">
                <Shield className="w-4 h-4" />
                By proceeding, you agree to our terms and conditions
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Payment;
