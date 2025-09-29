-- Create profiles table for user information
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view their own profile" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own profile" 
ON public.profiles 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create locations table for specific places within destinations
CREATE TABLE public.locations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  destination TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  base_price INTEGER NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security for locations
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;

-- Create policy for locations (public read access)
CREATE POLICY "Locations are viewable by everyone" 
ON public.locations 
FOR SELECT 
USING (true);

-- Create bookings table
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  location_id UUID NOT NULL REFERENCES public.locations(id) ON DELETE CASCADE,
  number_of_people INTEGER NOT NULL,
  total_price INTEGER NOT NULL,
  upi_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  booking_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Create policies for bookings
CREATE POLICY "Users can view their own bookings" 
ON public.bookings 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own bookings" 
ON public.bookings 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own bookings" 
ON public.bookings 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create travelers table for storing ID details
CREATE TABLE public.travelers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  id_number TEXT NOT NULL,
  id_type TEXT NOT NULL DEFAULT 'aadhar',
  age INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.travelers ENABLE ROW LEVEL SECURITY;

-- Create policies for travelers
CREATE POLICY "Users can view travelers for their bookings" 
ON public.travelers 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.bookings 
    WHERE bookings.id = travelers.booking_id 
    AND bookings.user_id = auth.uid()
  )
);

CREATE POLICY "Users can create travelers for their bookings" 
ON public.travelers 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.bookings 
    WHERE bookings.id = travelers.booking_id 
    AND bookings.user_id = auth.uid()
  )
);

-- Insert sample locations for each destination
INSERT INTO public.locations (destination, name, description, base_price, image_url) VALUES
('Rajasthan', 'Jaipur', 'The Pink City - Capital of Rajasthan', 8500, null),
('Rajasthan', 'Jodhpur', 'The Blue City - Gateway to Thar Desert', 7200, null),
('Rajasthan', 'Udaipur', 'The City of Lakes - Venice of the East', 9800, null),
('Kerala', 'Munnar', 'Hill Station with Tea Plantations', 6500, null),
('Kerala', 'Alleppey', 'Venice of the East - Backwaters', 5800, null),
('Kerala', 'Kochi', 'Queen of the Arabian Sea', 4200, null),
('Himachal Pradesh', 'Shimla', 'Queen of Hills - Colonial Charm', 7500, null),
('Himachal Pradesh', 'Manali', 'Valley of Gods - Adventure Hub', 8200, null),
('Himachal Pradesh', 'Dharamshala', 'Little Lhasa - Dalai Lama Residence', 6800, null),
('Goa', 'North Goa', 'Beaches and Nightlife', 5500, null),
('Goa', 'South Goa', 'Peaceful Beaches and Churches', 4800, null),
('Tamil Nadu', 'Chennai', 'Detroit of India - Cultural Capital', 4000, null),
('Tamil Nadu', 'Madurai', 'Temple City - Meenakshi Temple', 3500, null),
('Tamil Nadu', 'Ooty', 'Queen of Hill Stations', 6200, null),
('Uttarakhand', 'Rishikesh', 'Yoga Capital of the World', 5200, null),
('Uttarakhand', 'Nainital', 'Lake District of India', 6800, null),
('Uttarakhand', 'Haridwar', 'Gateway to Gods', 4500, null);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data ->> 'full_name');
  RETURN NEW;
END;
$$;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();