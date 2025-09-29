import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Home, IndianRupee, Calendar, Users, MapPin } from 'lucide-react';
import { MotionButton } from '@/components/ui/motion-button';
import { Card } from '@/components/ui/card';

interface BookingSuccessState {
  bookingId: string;
  location: {
    name: string;
    destination: string;
  };
  travelers: number;
  totalPrice: number;
  upiId: string;
}

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state as BookingSuccessState;

  if (!bookingData) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-wanderlust-dark flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full"
      >
        <Card className="bg-gradient-card border-wanderlust-gold/10 p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto" />
          </motion.div>

          <h1 className="text-3xl font-bold text-wanderlust-gold mb-4">
            Booking Confirmed!
          </h1>
          
          <p className="text-foreground/80 mb-8">
            Your trip has been successfully booked. We'll send you a confirmation email shortly.
          </p>

          <div className="bg-wanderlust-surface/50 rounded-lg p-6 mb-8 text-left">
            <h2 className="text-xl font-semibold text-wanderlust-gold mb-4">
              Booking Details
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-foreground/80">Booking ID</span>
                <span className="font-mono text-sm bg-wanderlust-dark rounded px-2 py-1">
                  {bookingData.bookingId.slice(0, 8)}...
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-wanderlust-gold" />
                  <span className="text-foreground/80">Destination</span>
                </div>
                <span className="text-foreground">
                  {bookingData.location.name}, {bookingData.location.destination}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-wanderlust-gold" />
                  <span className="text-foreground/80">Travelers</span>
                </div>
                <span className="text-foreground">{bookingData.travelers}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-wanderlust-gold" />
                  <span className="text-foreground/80">Total Amount</span>
                </div>
                <span className="text-foreground font-semibold">
                  ₹{bookingData.totalPrice.toLocaleString()}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-foreground/80">Payment UPI ID</span>
                <span className="font-mono text-xs bg-wanderlust-dark rounded px-2 py-1">
                  {bookingData.upiId}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <MotionButton
              onClick={() => navigate('/')}
              variant="wanderlust"
              className="flex-1"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </MotionButton>
            
            <MotionButton
              onClick={() => window.print()}
              variant="outline"
              className="flex-1"
            >
              <Download className="w-4 h-4" />
              Download Receipt
            </MotionButton>
          </div>

          <div className="mt-8 text-sm text-foreground/60">
            <p>
              For any queries, contact us at{' '}
              <span className="text-wanderlust-gold">+918439920954</span> or{' '}
              <span className="text-wanderlust-gold">divyanshgujjar45@gmail.com</span>
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default BookingSuccess;