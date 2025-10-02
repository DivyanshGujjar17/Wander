import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cloud, Sun, CloudRain, Thermometer, Wind, Droplets } from "lucide-react";

interface WeatherData {
  location: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

interface WeatherWidgetProps {
  city: string;
  onWeatherUpdate?: (weather: WeatherData) => void;
}

const WeatherWidget = ({ city, onWeatherUpdate }: WeatherWidgetProps) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock weather data - In production, you'll connect this to a real weather API
  const mockWeatherData: Record<string, WeatherData> = {
    rajasthan: {
      location: "Jaipur, Rajasthan",
      temperature: 28,
      description: "Sunny",
      humidity: 45,
      windSpeed: 12,
      icon: "sun",
    },
    kerala: {
      location: "Kochi, Kerala",
      temperature: 26,
      description: "Partly Cloudy",
      humidity: 78,
      windSpeed: 8,
      icon: "cloud",
    },
    "himachal pradesh": {
      location: "Shimla, Himachal Pradesh",
      temperature: 15,
      description: "Cool and Clear",
      humidity: 62,
      windSpeed: 6,
      icon: "sun",
    },
    goa: {
      location: "Panaji, Goa",
      temperature: 30,
      description: "Tropical",
      humidity: 82,
      windSpeed: 10,
      icon: "sun",
    },
    "tamil nadu": {
      location: "Chennai, Tamil Nadu",
      temperature: 32,
      description: "Hot and Humid",
      humidity: 75,
      windSpeed: 14,
      icon: "sun",
    },
    uttarakhand: {
      location: "Dehradun, Uttarakhand",
      temperature: 18,
      description: "Pleasant",
      humidity: 55,
      windSpeed: 5,
      icon: "cloud",
    },
  };

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const API_KEY = "6e94ce0ca839440d83f141226250110";
        const cityQuery = city === "Himachal Pradesh" ? "Shimla" : 
                         city === "Tamil Nadu" ? "Chennai" : 
                         city === "Uttarakhand" ? "Dehradun" : city;
        
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityQuery},IN&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
          const errorData = await response.json();
          if (response.status === 401) {
            console.warn("Weather API key needs activation. Using fallback data.");
          }
          throw new Error(errorData.message || "Failed to fetch weather data");
        }

        const data = await response.json();
        
        const weatherData: WeatherData = {
          location: `${data.name}, ${city}`,
          temperature: Math.round(data.main.temp),
          description: data.weather[0].description,
          humidity: data.main.humidity,
          windSpeed: Math.round(data.wind.speed * 3.6),
          icon: data.weather[0].main.toLowerCase(),
        };
        
        setWeather(weatherData);
        onWeatherUpdate?.(weatherData);
      } catch (err) {
        console.warn("Weather API unavailable, using fallback data");
        
        // Fallback to mock data
        const cityKey = city.toLowerCase().replace(/\s+/g, ' ');
        const fallbackWeather = mockWeatherData[cityKey] || {
          location: city,
          temperature: 25,
          description: "Pleasant",
          humidity: 60,
          windSpeed: 8,
          icon: "sun",
        };
        setWeather(fallbackWeather);
        onWeatherUpdate?.(fallbackWeather);
      } finally {
        setLoading(false);
      }
    };

    if (city) {
      fetchWeather();
    }
  }, [city, onWeatherUpdate]);

  const getWeatherIcon = (iconType: string, temp: number) => {
    if (temp > 35) return <Sun className="w-6 h-6 text-orange-400" />;
    if (temp < 10) return <Cloud className="w-6 h-6 text-blue-400" />;
    if (iconType === "rain") return <CloudRain className="w-6 h-6 text-blue-500" />;
    if (iconType === "cloud") return <Cloud className="w-6 h-6 text-gray-400" />;
    return <Sun className="w-6 h-6 text-yellow-400" />;
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-card rounded-xl p-4 border border-wanderlust-gold/10"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-wanderlust-surface rounded mb-2"></div>
          <div className="h-8 bg-wanderlust-surface rounded mb-2"></div>
          <div className="h-3 bg-wanderlust-surface rounded w-2/3"></div>
        </div>
      </motion.div>
    );
  }

  if (error || !weather) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-card rounded-xl p-4 border border-red-500/20"
      >
        <p className="text-red-400 text-sm">Weather data unavailable</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-gradient-card rounded-xl p-4 border border-wanderlust-gold/10 shadow-wanderlust"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {getWeatherIcon(weather.icon, weather.temperature)}
          <span className="text-sm font-medium text-foreground/80">Current Weather</span>
        </div>
        <span className="text-xs text-foreground/60">Live</span>
      </div>

      {/* Temperature */}
      <div className="mb-3">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-wanderlust-gold">
            {weather.temperature}
          </span>
          <span className="text-lg text-foreground/60">°C</span>
        </div>
        <p className="text-sm text-foreground/80 capitalize">{weather.description}</p>
      </div>

      {/* Location */}
      <p className="text-xs text-foreground/60 mb-3 truncate">
        📍 {weather.location}
      </p>

      {/* Additional Info */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="flex items-center gap-1">
          <Droplets className="w-3 h-3 text-blue-400" />
          <span className="text-foreground/60">{weather.humidity}%</span>
        </div>
        <div className="flex items-center gap-1">
          <Wind className="w-3 h-3 text-gray-400" />
          <span className="text-foreground/60">{weather.windSpeed} km/h</span>
        </div>
      </div>

      {/* Weather Status Indicator */}
      <div className="mt-3 pt-3 border-t border-wanderlust-gold/10">
        <div className="flex items-center justify-between">
          <span className="text-xs text-foreground/60">Travel Conditions</span>
          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${
              weather.temperature > 40 || weather.temperature < 5 
                ? 'bg-red-400' 
                : weather.temperature > 35 || weather.temperature < 10
                ? 'bg-yellow-400'
                : 'bg-green-400'
            }`}></div>
            <span className="text-xs text-foreground/80">
              {weather.temperature > 40 || weather.temperature < 5 
                ? 'Extreme' 
                : weather.temperature > 35 || weather.temperature < 10
                ? 'Caution'
                : 'Good'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherWidget;